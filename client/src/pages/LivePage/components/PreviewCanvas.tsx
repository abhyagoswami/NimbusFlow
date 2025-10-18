import React, { useRef, useCallback } from "react";
import { Stage } from "react-konva";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import type { Project } from "@/types/Project";
import type { Guest } from "@/types/Guest";
import type Konva from "konva";

import { useSeating } from "@/pages/SandboxPage/contexts/SeatingContext";

import { GridLayer } from "@/pages/SandboxPage/components/Canvas/GridCanvas/layers/GridLayer";
import { WallsLayer } from "@/pages/SandboxPage/components/Canvas/GridCanvas/layers/WallsLayer";
import { TextLayer } from "@/pages/SandboxPage/components/Canvas/GridCanvas/layers/TextLayer";
import { PreviewTablesLayer } from "./PreviewTablesLayer";

import { useCanvasState } from "@/pages/SandboxPage/components/Canvas/GridCanvas/hooks/useCanvasState";
import { useSceneObjects } from "@/pages/SandboxPage/components/Canvas/GridCanvas/state/useSceneObjects";

import {
  GRID_SIZE,
  MIN_SCALE,
  MAX_SCALE,
  SCALE_BY,
} from "@/pages/SandboxPage/components/Canvas/GridCanvas/utils/constants";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type PreviewCanvasProps = {
  project: Project;
  className?: string;
  currentGuest?: Guest | null;
};

export const PreviewCanvas: React.FC<PreviewCanvasProps> = ({
  project,
  className,
  currentGuest,
}) => {
  const stageRef = useRef<Konva.Stage>(null);
  const { assignments } = useSeating();

  const { theme } = useTheme();
  const effectiveTheme =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;

  const {
    hostRef,
    dim,
    stageScale,
    setStageScale,
    stagePos,
    setStagePos,
    isPanning,
    setIsPanning,
    lastPanPoint,
    setLastPanPoint,
  } = useCanvasState();

  const { tables, walls } = useSceneObjects(
    project.floorplandata?.walls || [],
    project.floorplandata?.tables || [],
  );

  const [showAxisLines, setShowAxisLines] = React.useState(false);
  const [showGridLines, setShowGridLines] = React.useState(true);

  const texts = project.floorplandata?.texts || [];

  const userTableId = React.useMemo(() => {
    if (!currentGuest) return null;

    const assignment = assignments[currentGuest.id];
    const tableId = assignment?.tableId || null;

    return tableId;
  }, [currentGuest, assignments]);

  const handleWheel = useCallback(
    (e: Konva.KonvaEventObject<WheelEvent>) => {
      e.evt.preventDefault();

      const stage = stageRef.current;
      if (!stage) return;

      const oldScale = stage.scaleX();
      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const mousePointTo = {
        x: (pointer.x - stage.x()) / oldScale,
        y: (pointer.y - stage.y()) / oldScale,
      };

      const direction = e.evt.deltaY > 0 ? -1 : 1;
      const factor = direction > 0 ? SCALE_BY : 1 / SCALE_BY;
      const newScale = Math.min(
        MAX_SCALE,
        Math.max(MIN_SCALE, oldScale * factor),
      );

      setStageScale(newScale);

      const newPos = {
        x: pointer.x - mousePointTo.x * newScale,
        y: pointer.y - mousePointTo.y * newScale,
      };
      setStagePos(newPos);
    },
    [setStageScale, setStagePos],
  );

  const handleMouseDown = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent>) => {
      if (e.evt.button === 1 || e.evt.button === 0) {
        setIsPanning(true);
        setLastPanPoint({ x: e.evt.clientX, y: e.evt.clientY });
      }
    },
    [setIsPanning, setLastPanPoint],
  );

  const handleTouchStart = useCallback(
    (e: Konva.KonvaEventObject<TouchEvent>) => {
      e.evt.preventDefault();
      const touch = e.evt.touches[0];
      if (touch) {
        setIsPanning(true);
        setLastPanPoint({ x: touch.clientX, y: touch.clientY });
      }
    },
    [setIsPanning, setLastPanPoint],
  );

  const handleMouseMove = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent>) => {
      if (!isPanning || !lastPanPoint) return;

      const dx = e.evt.clientX - lastPanPoint.x;
      const dy = e.evt.clientY - lastPanPoint.y;

      setStagePos((prev) => ({
        x: prev.x + dx,
        y: prev.y + dy,
      }));

      setLastPanPoint({ x: e.evt.clientX, y: e.evt.clientY });
    },
    [isPanning, lastPanPoint, setStagePos, setLastPanPoint],
  );

  const handleTouchMove = useCallback(
    (e: Konva.KonvaEventObject<TouchEvent>) => {
      if (!isPanning || !lastPanPoint) return;

      e.evt.preventDefault();
      const touch = e.evt.touches[0];
      if (!touch) return;

      const dx = touch.clientX - lastPanPoint.x;
      const dy = touch.clientY - lastPanPoint.y;

      setStagePos((prev) => ({
        x: prev.x + dx,
        y: prev.y + dy,
      }));

      setLastPanPoint({ x: touch.clientX, y: touch.clientY });
    },
    [isPanning, lastPanPoint, setStagePos, setLastPanPoint],
  );

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
    setLastPanPoint(null);
  }, [setIsPanning, setLastPanPoint]);

  const handleTouchEnd = useCallback(() => {
    setIsPanning(false);
    setLastPanPoint(null);
  }, [setIsPanning, setLastPanPoint]);

  const resetView = useCallback(() => {
    setStageScale(0.5);
    setStagePos({ x: dim.w / 2, y: dim.h / 2 });
  }, [dim, setStageScale, setStagePos]);

  const zoomIn = useCallback(() => {
    setStageScale((s) => Math.min(MAX_SCALE, s * SCALE_BY));
  }, [setStageScale]);

  const zoomOut = useCallback(() => {
    setStageScale((s) => Math.max(MIN_SCALE, s / SCALE_BY));
  }, [setStageScale]);

  return (
    <div
      ref={hostRef}
      className={cn(
        "relative w-full h-full min-h-0 overflow-hidden bg-gray-50 dark:bg-slate-900 rounded-lg border",
        isPanning ? "cursor-grabbing" : "cursor-grab",
        className,
      )}
      style={{
        touchAction: "none",
      }}
    >
      <div className="absolute top-2 right-2 z-10 flex gap-2 flex-col items-end">
        <div className="flex gap-2">
          <Button onClick={zoomIn} variant="outline" title="Zoom In">
            +
          </Button>
          <Button onClick={zoomOut} variant="outline" title="Zoom Out">
            -
          </Button>
          <Button onClick={resetView} variant="outline" title="Reset View">
            ⌂
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Checkbox
              id="show-axis-lines"
              checked={showAxisLines}
              onCheckedChange={(checked) => setShowAxisLines(checked === true)}
            />
            <Label htmlFor="show-axis-lines">Show Axis Lines</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="show-grid-lines"
              checked={showGridLines}
              onCheckedChange={(checked) => setShowGridLines(checked === true)}
            />
            <Label htmlFor="show-grid-lines">Show Grid Lines</Label>
          </div>
        </div>
      </div>

      <div className="absolute bottom-2 left-2 z-10 px-2 py-1 bg-background/80 border rounded text-sm">
        {Math.round(stageScale * 100)}%
      </div>
      {dim.w > 0 && dim.h > 0 && (
        <Stage
          ref={stageRef}
          width={dim.w}
          height={dim.h}
          scaleX={stageScale}
          scaleY={stageScale}
          x={stagePos.x}
          y={stagePos.y}
          draggable={false}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
        >
          <GridLayer
            stageWidth={dim.w}
            stageHeight={dim.h}
            stageScale={stageScale}
            stageX={stagePos.x}
            stageY={stagePos.y}
            gridSize={GRID_SIZE}
            theme={effectiveTheme}
            showAxisLines={showAxisLines}
            showGridLines={showGridLines}
          />

          <WallsLayer
            walls={walls}
            draftWall={null}
            hoverAnchor={null}
            editingWallId={null}
            gridSize={GRID_SIZE}
            stageScale={stageScale}
            theme={effectiveTheme}
            tool="select"
            drawingMode="detecting"
            isDragging={false}
            onWallDoubleClick={() => {}}
            onWallErase={() => {}}
            wallColor="auto"
          />

          <PreviewTablesLayer tables={tables} userTableId={userTableId} />

          <TextLayer
            texts={texts}
            selectedTextId={null}
            tool="select"
            theme={effectiveTheme}
            onTextSelect={() => {}}
            onTextTransform={() => {}}
            onTextDoubleClick={() => {}}
            onTextDelete={() => {}}
          />
        </Stage>
      )}
    </div>
  );
};
