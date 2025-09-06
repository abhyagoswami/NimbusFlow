import React, {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useEffect,
  useCallback,
} from "react";
import { Stage, Layer, Line, Circle, Label, Text, Tag } from "react-konva";
import CanvasControls from "./CanvasControls";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import GridLines from "@/components/sandbox-components/GridLines";
import { TableShape } from "./TableShape";
import { TABLE_TYPES } from "@/data/tableTypes";
import type { PlacedTable } from "@/types/tables";
import {
  dist2,
  midpoint,
  unitNormal,
} from "@/components/sandbox-components/helpers/geom";

type Tool = "select" | "wall" | "erase" | string;

type GridCanvasProps = {
  className?: string;
  tool: Tool;
  activeTableId: string | null;
};

type Point = { x: number; y: number };
type Wall = { id: string; start: Point; end: Point };

type AnchorPoint = {
  id: string;
  x: number;
  y: number;
  wallId: string;
  end: "start" | "end";
};

const PPM = 40; // pixels-per-meter
const MAX_DIM_M = 800;
const MIN_INPUT_M = 1;

const MIN_SCALE = 0.05;
const MAX_SCALE = 20;
const SCALE_BY = 1.05;

const AXIS_PX = 12; // straight-line snap threshold (px)

const GridCanvas: React.FC<GridCanvasProps> = ({
  className,
  tool,
  activeTableId,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<any>(null);

  const [dim, setDim] = useState({ w: 0, h: 0 });

  // world size in meters
  const [widthM, setWidthM] = useState<number>(100);
  const [heightM, setHeightM] = useState<number>(50);

  // stage transform (pan/zoom)
  const [stageScale, setStageScale] = useState(1);
  const [stagePos, setStagePos] = useState({ x: 0, y: 0 });

  // scene objects
  const [tables, setTables] = useState<PlacedTable[]>([]);
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [walls, setWalls] = useState<Wall[]>([]);

  // drawing state
  const [isDrawing, setIsDrawing] = useState(false);
  const [draftStart, setDraftStart] = useState<Point | null>(null);
  const [draftEnd, setDraftEnd] = useState<Point | null>(null);

  // snapping state
  const [hoverAnchor, setHoverAnchor] = useState<AnchorPoint | null>(null);
  const [activeAnchor, setActiveAnchor] = useState<AnchorPoint | null>(null);

  // editing label state
  const [editingWallId, setEditingWallId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState<string>("");
  const [editingLabelWorldPos, setEditingLabelWorldPos] =
    useState<Point | null>(null);
  const [editorScreenPos, setEditorScreenPos] = useState<{
    x: number;
    y: number;
  } | null>(null);

  // theme colors for grid/overlays
  const { theme } = useTheme();
  const effectiveTheme =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;

  // derived anchors from walls
  const anchorPoints = useMemo<AnchorPoint[]>(
    () =>
      walls.flatMap((w) => [
        {
          id: `${w.id}:start`,
          wallId: w.id,
          end: "start",
          x: w.start.x,
          y: w.start.y,
        },
        { id: `${w.id}:end`, wallId: w.id, end: "end", x: w.end.x, y: w.end.y },
      ]),
    [walls],
  );

  // container sizing
  useLayoutEffect(() => {
    if (!hostRef.current) return;
    const update = () => {
      if (!hostRef.current) return;
      setDim({
        w: hostRef.current.clientWidth,
        h: hostRef.current.clientHeight,
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(hostRef.current);
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  const clampM = (v: number) =>
    Math.max(MIN_INPUT_M, Math.min(MAX_DIM_M, isFinite(v) ? v : MIN_INPUT_M));

  // world size in world-px (at scale 1)
  const worldWpx = useMemo(() => widthM * PPM, [widthM]);
  const worldHpx = useMemo(() => heightM * PPM, [heightM]);

  // fit world to viewport
  const fitToScreen = React.useCallback(() => {
    if (!dim.w || !dim.h || !worldWpx || !worldHpx) return;
    const margin = 24;
    const scaleX = (dim.w - margin) / worldWpx;
    const scaleY = (dim.h - margin) / worldHpx;
    const nextScale = Math.max(
      MIN_SCALE,
      Math.min(MAX_SCALE, Math.min(scaleX, scaleY)),
    );
    const nextPos = {
      x: (dim.w - worldWpx * nextScale) / 2,
      y: (dim.h - worldHpx * nextScale) / 2,
    };
    setStageScale(nextScale);
    setStagePos(nextPos);
  }, [dim.w, dim.h, worldWpx, worldHpx]);

  useLayoutEffect(() => {
    fitToScreen();
  }, [fitToScreen]);

  // pointer in world coords
  const getWorldPointer = (): Point | null => {
    const stage = stageRef.current;
    const p = stage?.getPointerPosition();
    if (!stage || !p) return null;
    const inv = stage.getAbsoluteTransform().copy().invert();
    return inv.point(p);
  };

  // world -> screen (for HTML input overlay)
  const worldToScreen = (pt: Point): { x: number; y: number } => {
    const stage = stageRef.current;
    if (!stage) return { x: pt.x, y: pt.y };
    const t = stage.getAbsoluteTransform();
    return t.point(pt);
  };

  // clamp a point to the world bounds
  const clampToWorld = (pt: Point): Point => ({
    x: Math.max(0, Math.min(worldWpx, pt.x)),
    y: Math.max(0, Math.min(worldHpx, pt.y)),
  });

  // nearest anchor finder (returns anchor + squared distance)
  const getNearestAnchor = (
    pointer: Point,
    anchors: AnchorPoint[],
    excludeId?: string,
  ): { anchor: AnchorPoint | null; d2: number } =>
    anchors.reduce<{ anchor: AnchorPoint | null; d2: number }>(
      (best, a) => {
        if (excludeId && a.id === excludeId) return best;
        const d2val = dist2(pointer, a);
        return d2val < best.d2 ? { anchor: a, d2: d2val } : best;
      },
      { anchor: null, d2: Infinity },
    );

  // recompute overlay input position when editing and transforms change
  useEffect(() => {
    if (!editingWallId) return;
    // recompute label world pos from current wall geometry
    const w = walls.find((x) => x.id === editingWallId);
    if (!w) return;
    const mid = midpoint(w.start, w.end);
    const n = unitNormal(w.start, w.end);
    const ui = 1 / stageScale;
    const offset = 8 * ui;
    const labelWorld = { x: mid.x + n.x * offset, y: mid.y + n.y * offset };
    setEditingLabelWorldPos(labelWorld);
    setEditorScreenPos(worldToScreen(labelWorld));
  }, [editingWallId, walls, stageScale, stagePos.x, stagePos.y]);

  // pointer move
  const handlePointerMove = () => {
    if (tool !== "wall") return;

    const wp = getWorldPointer();
    if (!wp) return;

    // snapping hover logic
    const { anchor, d2 } = getNearestAnchor(wp, anchorPoints, activeAnchor?.id);
    const enter2 = (14 / stageScale) ** 2;
    const exit2 = (10 / stageScale) ** 2;

    if (!hoverAnchor) {
      if (anchor && d2 <= enter2) setHoverAnchor(anchor);
    } else {
      const cur2 = dist2(wp, hoverAnchor);
      if (cur2 > exit2) {
        if (anchor && d2 <= enter2 && anchor.id !== hoverAnchor.id) {
          setHoverAnchor(anchor);
        } else if (!anchor || d2 > enter2) {
          setHoverAnchor(null);
        }
      }
    }

    // update draft end while drawing (with axis snap)
    if (isDrawing) {
      let end = hoverAnchor ? { x: hoverAnchor.x, y: hoverAnchor.y } : wp;

      if (draftStart) {
        const snapThreshold = AXIS_PX / stageScale; // convert screen px to world units
        const dx = Math.abs(end.x - draftStart.x);
        const dy = Math.abs(end.y - draftStart.y);
        if (dx < snapThreshold || dy < snapThreshold) {
          if (dx <= dy)
            end = { ...end, x: draftStart.x }; // snap vertical
          else end = { ...end, y: draftStart.y }; // snap horizontal
        }
      }
      setDraftEnd(clampToWorld(end));
    }
  };

  // start wall
  const handlePointerDown = (e: any) => {
    if (tool !== "wall") return;

    if (
      e?.target?.hasName?.("wall-label") ||
      e?.target?.findAncestor?.(".wall-label")
    ) {
      return;
    }

    const wp = getWorldPointer();
    if (!wp) return;

    setActiveAnchor(hoverAnchor ?? null);
    const start = hoverAnchor ? { x: hoverAnchor.x, y: hoverAnchor.y } : wp;

    setIsDrawing(true);
    setDraftStart(clampToWorld(start));
    setDraftEnd(clampToWorld(start));
    setSelectedTableId(null);
  };

  // finish wall
  const handlePointerUp = () => {
    if (tool !== "wall" || !isDrawing || !draftStart || !draftEnd) return;

    const start = clampToWorld(draftStart);
    const end = hoverAnchor
      ? clampToWorld({ x: hoverAnchor.x, y: hoverAnchor.y })
      : clampToWorld(draftEnd);

    setWalls((prev) => [...prev, { id: `wall-${Date.now()}`, start, end }]);

    setIsDrawing(false);
    setDraftStart(null);
    setDraftEnd(null);
    setHoverAnchor(null);
    setActiveAnchor(null);
  };

  // table placement on empty stage click
  const handleStageClick = (e: any) => {
    if (e.target !== e.target.getStage()) return;
    setSelectedTableId(null);

    if (
      activeTableId &&
      tool !== "select" &&
      tool !== "wall" &&
      tool !== "erase"
    ) {
      const tt = TABLE_TYPES.find((t) => t.id === activeTableId);
      const wp = getWorldPointer();
      if (!tt || !wp) return;

      const pos = clampToWorld(wp);
      const newTable: PlacedTable = {
        id: `table-${Date.now()}`,
        typeId: activeTableId,
        x: pos.x,
        y: pos.y,
        rotation: 0,
      };
      setTables((prev) => [...prev, newTable]);
    }
  };

  const handleTableSelect = (tableId: string) => {
    if (tool === "select") setSelectedTableId(tableId);
  };

  const handleTableChange = (updated: PlacedTable) => {
    const clamped: PlacedTable = {
      ...updated,
      x: Math.max(0, Math.min(worldWpx, updated.x)),
      y: Math.max(0, Math.min(worldHpx, updated.y)),
    };
    setTables((prev) => prev.map((t) => (t.id === clamped.id ? clamped : t)));
  };

  const handleDeleteLastWall = () => {
    if (isDrawing) {
      setIsDrawing(false);
      setDraftStart(null);
      setDraftEnd(null);
      return;
    }
    setWalls((prev) => (prev.length ? prev.slice(0, -1) : prev));
  };

  // begin editing a wall's label
  const startEditingWall = useCallback(
    (w: Wall) => {
      const lenM = Math.hypot(w.end.x - w.start.x, w.end.y - w.start.y) / PPM;
      const mid = midpoint(w.start, w.end);
      const n = unitNormal(w.start, w.end);
      const ui = 1 / stageScale;
      const offset = 8 * ui;
      const labelWorld = { x: mid.x + n.x * offset, y: mid.y + n.y * offset };

      setEditingWallId(w.id);
      setEditingValue(lenM.toFixed(2));
      setEditingLabelWorldPos(labelWorld);
      setEditorScreenPos(worldToScreen(labelWorld));
    },
    [stageScale],
  );

  // cancel editing
  const cancelEdit = () => {
    setEditingWallId(null);
    setEditingValue("");
    setEditingLabelWorldPos(null);
    setEditorScreenPos(null);
  };

  // commit editing
  const commitEdit = () => {
    if (!editingWallId) return cancelEdit();
    const parsed = parseFloat(editingValue);
    if (!Number.isFinite(parsed) || parsed <= 0) return cancelEdit();

    setWalls((prev) => {
      const idx = prev.findIndex((w) => w.id === editingWallId);
      if (idx === -1) return prev;
      const w = prev[idx];

      const dir = { x: w.end.x - w.start.x, y: w.end.y - w.start.y };
      const len = Math.hypot(dir.x, dir.y);
      if (len === 0) return prev;

      const u = { x: dir.x / len, y: dir.y / len }; // unit direction from start -> end
      const targetPx = parsed * PPM;
      const newEnd = {
        x: w.start.x + u.x * targetPx,
        y: w.start.y + u.y * targetPx,
      };

      // reject if outside canvas
      if (
        newEnd.x < 0 ||
        newEnd.x > worldWpx ||
        newEnd.y < 0 ||
        newEnd.y > worldHpx
      ) {
        return prev; // no change
      }

      const updated = [...prev];
      updated[idx] = { ...w, end: newEnd };
      return updated;
    });

    cancelEdit();
  };

  // focus the overlay input
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (editorScreenPos && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editorScreenPos]);

  return (
    <div
      ref={hostRef}
      className={cn(
        "relative w-full h-full min-h-0 overflow-hidden bg-gray-50 dark:bg-slate-900",
        className,
      )}
    >
      {/* simple controls */}
      <div className="absolute z-10 top-2 left-2 bg-background/80 backdrop-blur px-3 py-2 border rounded-lg flex flex-wrap items-center gap-2">
        <label className="text-sm">Width (m)</label>
        <input
          className="w-24 px-2 py-1 text-sm border rounded"
          type="number"
          step="1"
          min={MIN_INPUT_M}
          max={MAX_DIM_M}
          value={widthM}
          onChange={(e) => setWidthM(clampM(Number(e.target.value)))}
        />
        <label className="text-sm">Height (m)</label>
        <input
          className="w-24 px-2 py-1 text-sm border rounded"
          type="number"
          step="1"
          min={MIN_INPUT_M}
          max={MAX_DIM_M}
          value={heightM}
          onChange={(e) => setHeightM(clampM(Number(e.target.value)))}
        />
        <button
          className="px-3 py-1 text-sm border rounded hover:bg-accent"
          onClick={fitToScreen}
        >
          Fit to screen
        </button>
      </div>

      <CanvasControls
        className="absolute top-2 right-2 z-10 pointer-events-auto"
        mode="select"
        onTogglePan={() => {}}
        onZoomIn={() => setStageScale((s) => Math.min(MAX_SCALE, s * SCALE_BY))}
        onZoomOut={() =>
          setStageScale((s) => Math.max(MIN_SCALE, s / SCALE_BY))
        }
        onDelete={handleDeleteLastWall}
        zoomPercent={Math.round(stageScale * 100)}
      />

      {dim.w > 0 && dim.h > 0 && (
        <Stage
          ref={stageRef}
          width={dim.w}
          height={dim.h}
          scaleX={stageScale}
          scaleY={stageScale}
          x={stagePos.x}
          y={stagePos.y}
          draggable={tool === "select"} // pan with select tool
          onClick={handleStageClick}
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerUp}
        >
          {/* GRID */}
          <Layer
            listening={false}
            hitGraphEnabled={false}
            perfectDrawEnabled={false}
          >
            <GridLines
              widthMeters={widthM}
              heightMeters={heightM}
              pixelsPerMeter={PPM}
              color={effectiveTheme === "dark" ? "#9ca3af" : "#4b5563"}
              opacity={effectiveTheme === "dark" ? 0.2 : 0.25}
              thicknessPx={1}
              showBorder
              borderColor={effectiveTheme === "dark" ? "#475569" : "#94a3b8"}
              borderWidthPx={2}
            />
          </Layer>

          {/* WALLS + DRAFT + SNAP VISUALS */}
          <Layer>
            {walls.map((w) => {
              // live length label
              const meters =
                Math.hypot(w.end.x - w.start.x, w.end.y - w.start.y) / PPM;
              const mid = midpoint(w.start, w.end);
              const n = unitNormal(w.start, w.end);
              const ui = 1 / stageScale;
              const offset = 8 * ui;
              const labelPos = {
                x: mid.x + n.x * offset,
                y: mid.y + n.y * offset,
              };

              return (
                <React.Fragment key={w.id}>
                  <Line
                    points={[w.start.x, w.start.y, w.end.x, w.end.y]}
                    stroke={effectiveTheme === "dark" ? "#fff" : "#000"}
                    strokeWidth={2}
                    lineCap="round"
                    lineJoin="round"
                  />
                  {editingWallId !== w.id && (
                    <Label
                      name="wall-label"
                      x={labelPos.x}
                      y={labelPos.y}
                      listening
                      onMouseDown={(e) => (e.cancelBubble = true)}
                      onClick={(e) => (e.cancelBubble = true)}
                      onTap={(e) => (e.cancelBubble = true)}
                      onDblClick={(e) => {
                        e.cancelBubble = true;
                        startEditingWall(w);
                      }}
                    >
                      <Tag
                        fill="rgba(0,0,0,0.65)"
                        stroke="white"
                        strokeWidth={1 * ui}
                        cornerRadius={4 * ui}
                      />
                      <Text
                        text={`${meters.toFixed(2)} m`}
                        fontSize={14 * ui}
                        padding={4 * ui}
                        fill="white"
                      />
                    </Label>
                  )}
                </React.Fragment>
              );
            })}

            {/* draft preview while drawing */}
            {isDrawing && draftStart && draftEnd && (
              <>
                <Line
                  points={[draftStart.x, draftStart.y, draftEnd.x, draftEnd.y]}
                  stroke={
                    effectiveTheme === "dark"
                      ? "rgba(255,255,255,0.6)"
                      : "rgba(0,0,0,0.6)"
                  }
                  strokeWidth={2}
                  dash={[10, 5]}
                  lineCap="round"
                  lineJoin="round"
                />
                {/* live length label for draft */}
                {(() => {
                  const meters =
                    Math.hypot(
                      draftEnd.x - draftStart.x,
                      draftEnd.y - draftStart.y,
                    ) / PPM;
                  const mid = midpoint(draftStart, draftEnd);
                  const n = unitNormal(draftStart, draftEnd);
                  const ui = 1 / stageScale;
                  const offset = 8 * ui;
                  const labelPos = {
                    x: mid.x + n.x * offset,
                    y: mid.y + n.y * offset,
                  };
                  return (
                    <Label x={labelPos.x} y={labelPos.y} listening={false}>
                      <Tag
                        fill="rgba(0,0,0,0.65)"
                        stroke="white"
                        strokeWidth={1 * ui}
                        cornerRadius={4 * ui}
                      />
                      <Text
                        text={`${meters.toFixed(2)} m`}
                        fontSize={14 * ui}
                        padding={4 * ui}
                        fill="white"
                      />
                    </Label>
                  );
                })()}
              </>
            )}

            {/* snap hover circle */}
            {hoverAnchor && (
              <Circle
                x={hoverAnchor.x}
                y={hoverAnchor.y}
                radius={6 / stageScale}
                stroke={effectiveTheme === "dark" ? "#fff" : "#000"}
                strokeWidth={2 / stageScale}
                fill={
                  effectiveTheme === "dark"
                    ? "rgba(255,255,255,0.15)"
                    : "rgba(0,0,0,0.1)"
                }
                listening={false}
              />
            )}
          </Layer>

          {/* TABLES */}
          <Layer>
            {tables.map((t) => {
              const tt = TABLE_TYPES.find((x) => x.id === t.typeId);
              if (!tt) return null;
              return (
                <TableShape
                  key={t.id}
                  table={t}
                  tableType={tt}
                  isSelected={selectedTableId === t.id && tool === "select"}
                  onSelect={() => handleTableSelect(t.id)}
                  onChange={handleTableChange}
                />
              );
            })}
          </Layer>
        </Stage>
      )}

      {/* HTML input overlay for label editing */}
      {editingWallId && editorScreenPos && (
        <input
          ref={inputRef}
          className="absolute z-20 px-2 py-1 text-xs rounded border bg-background"
          style={{
            left: editorScreenPos.x,
            top: editorScreenPos.y,
            transform: "translate(-50%, -100%)",
          }}
          value={editingValue}
          onChange={(e) => setEditingValue(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={(e) => {
            if (e.key === "Enter") commitEdit();
            if (e.key === "Escape") cancelEdit();
          }}
        />
      )}
    </div>
  );
};

export default GridCanvas;
