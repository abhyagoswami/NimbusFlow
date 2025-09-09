import React, { useRef, useEffect } from "react";
import { Stage } from "react-konva";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import type { Mode } from "@/types/Mode";
import { useSeating } from "@/pages/SandboxPage/contexts/SeatingContext";
import type { Project } from "@/types/Project";
import { ProjectHeader } from "@/pages/SandboxPage/components/Canvas/ProjectHeader";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type Konva from "konva";

// Layer components
import { GridLayer } from "./GridLayer";
import { FloorplanLayer } from "./FloorplanLayer";
import { WallsLayer } from "./WallsLayer";
import { TablesLayer } from "./TablesLayer";
import { WallEditorOverlay } from "./WallEditorOverlay";
import CanvasControls from "./CanvasControls";
import { WidthHeightDisplay } from "./WidthHeightDisplay";

// Custom hooks
import { useWallDrawing } from "./hooks/useWallDrawing";
import { useWallEditing } from "./hooks/useWallEditing";

// hooks and utilities
import { useCanvasState } from "./hooks/useCanvasState";
import { useSceneObjects } from "./state/useSceneObjects";
import { useErrorHandling } from "./hooks/useErrorHandling";
import { useFloorplan } from "./hooks/useFloorplan";
import { useCoordinateUtils } from "./utils/coordinateUtils";
import { useViewUtils } from "./utils/viewUtils";
import { useKeyboardHandlers } from "./handlers/useKeyboardHandlers";
import { useMouseHandlers } from "./handlers/useMouseHandlers";
import { useStageClickHandler } from "./handlers/useStageClickHandler";
import { useTableHandlers } from "./handlers/useTableHandlers";
import { useWallHandlers } from "./handlers/useWallHandlers";
import { GRID_SIZE, MIN_SCALE, MAX_SCALE, SCALE_BY } from "./utils/constants";

type GridCanvasProps = {
  className?: string;
  tool: Tool;
  activeTableId: string | null;
  mode: Mode;
  project: Project;
  onSaveProject: (updates: {
    title: string;
    description: string;
  }) => Promise<void> | void;
};

const GridCanvas: React.FC<GridCanvasProps> = ({
  className,
  tool,
  activeTableId,
  mode,
  project,
  onSaveProject,
}) => {
  const stageRef = useRef<Konva.Stage>(null);
  const { selectedGuest, dropOnTable } = useSeating();

  // Theme
  const { theme } = useTheme();
  const effectiveTheme =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;

  // State hooks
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

  const {
    tables,
    setTables,
    selectedTableId,
    setSelectedTableId,
    walls,
    setWalls,
    anchorPoints,
  } = useSceneObjects();

  const { error, showError } = useErrorHandling();

  const {
    fileInputRef,
    floorplanImg,
    showFloorplan,
    setShowFloorplan,
    triggerAddFloorplan,
    handleFloorplanChange,
  } = useFloorplan(showError);

  // Utility hooks
  const { getWorldPointer, worldToScreen, snapToGrid } =
    useCoordinateUtils(stageRef);
  const { resetView } = useViewUtils({ dim, setStageScale, setStagePos });

  // Wall drawing hook
  const wallDrawing = useWallDrawing({
    anchorPoints,
    stageScale,
    gridSize: GRID_SIZE,
    onWallComplete: (wall) => {
      setWalls((prev) => [
        ...prev,
        {
          id: `wall-${Date.now()}`,
          start: wall.start,
          end: wall.end,
        },
      ]);
    },
    onError: showError,
  });

  // Wall editing hook
  const wallEditing = useWallEditing({
    walls,
    gridSize: GRID_SIZE,
    stageScale,
    onWallUpdate: setWalls,
    worldToScreen,
  });

  // Update wall editor position when transforms change
  useEffect(() => {
    wallEditing.updateEditorPosition();
  }, [stageScale, stagePos.x, stagePos.y, wallEditing]);

  // Handler hooks
  const { cancelEdit } = useKeyboardHandlers({ wallDrawing, wallEditing });

  const { handleWheel, handleMouseDown, handleMouseMove, handleMouseUp } =
    useMouseHandlers({
      stageRef,
      tool,
      stageScale,
      setStageScale,
      stagePos,
      setStagePos,
      isPanning,
      setIsPanning,
      lastPanPoint,
      setLastPanPoint,
      getWorldPointer,
      wallDrawing,
    });

  const { handleStageClick } = useStageClickHandler({
    tool,
    activeTableId,
    getWorldPointer,
    snapToGrid,
    wallDrawing,
    setSelectedTableId,
    setTables,
  });

  const { handleTableSelect, handleTableChange } = useTableHandlers({
    tool,
    setSelectedTableId,
    setTables,
  });

  const { handleDeleteLastWall, startEditingWall, commitEdit } =
    useWallHandlers({
      wallDrawing,
      wallEditing,
      setWalls,
    });

  return (
    <div
      ref={hostRef}
      className={cn(
        "relative w-full h-full min-h-0 overflow-hidden bg-gray-50 dark:bg-slate-900",
        className,
      )}
    >
      {error && (
        <div className="absolute top-2 left-1/2 z-20 -translate-x-1/2 rounded-md border bg-destructive/10 text-destructive px-3 py-1 text-sm shadow">
          {error}
        </div>
      )}

      <div className="absolute top-2 left-2 z-10 pointer-events-auto">
        <ProjectHeader project={project} onSave={onSaveProject} />
      </div>

      {/* top-right controls for canvas */}
      <CanvasControls
        className="absolute top-2 right-2 z-10 pointer-events-auto"
        zoomPercent={Math.round(stageScale * 100)}
        onZoomIn={() => setStageScale((s) => Math.min(MAX_SCALE, s * SCALE_BY))}
        onZoomOut={() =>
          setStageScale((s) => Math.max(MIN_SCALE, s / SCALE_BY))
        }
        onDelete={handleDeleteLastWall}
        resetScreen={resetView}
        onAddFloorplan={triggerAddFloorplan}
        canToggleFloorplan={!!floorplanImg}
        showFloorplan={showFloorplan}
        onToggleFloorplan={() => setShowFloorplan((s) => !s)}
      />

      {/* Bottom left positioned absolutely. */}
      <WidthHeightDisplay
        width={Math.round(dim.w / (GRID_SIZE * stageScale))}
        height={Math.round(dim.h / (GRID_SIZE * stageScale))}
      />

      {/* image upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFloorplanChange}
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
          draggable={false} // Don't make stage draggable - only individual objects should be draggable
          onClick={handleStageClick}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onWheel={handleWheel}
        >
          {/* INFINITE GRID LAYER */}
          <GridLayer
            stageWidth={dim.w}
            stageHeight={dim.h}
            stageScale={stageScale}
            stageX={stagePos.x}
            stageY={stagePos.y}
            gridSize={GRID_SIZE}
            theme={effectiveTheme}
          />

          {/* FLOORPLAN LAYER */}
          {floorplanImg && showFloorplan && (
            <FloorplanLayer
              image={floorplanImg}
              show={showFloorplan}
              worldWidth={800} // Fixed size for floorplan
              worldHeight={600}
            />
          )}

          {/* WALLS LAYER */}
          <WallsLayer
            walls={walls}
            draftWall={wallDrawing.draftWall}
            hoverAnchor={wallDrawing.hoverAnchor}
            editingWallId={wallEditing.editingWallId}
            gridSize={GRID_SIZE}
            stageScale={stageScale}
            theme={effectiveTheme}
            onWallDoubleClick={startEditingWall}
          />

          {/* TABLES LAYER */}
          <TablesLayer
            tables={tables}
            selectedTableId={selectedTableId}
            tool={tool}
            mode={mode}
            selectedGuest={selectedGuest}
            onTableSelect={(tableId: string) => {
              if (mode === "assign" && selectedGuest) {
                dropOnTable(tableId);
                return;
              }
              handleTableSelect(tableId);
            }}
            onTableChange={handleTableChange}
            onDropOnTable={dropOnTable}
          />
        </Stage>
      )}

      {/* WALL EDITOR OVERLAY */}
      <WallEditorOverlay
        isVisible={!!wallEditing.editingWallId}
        screenPosition={wallEditing.editorScreenPos}
        value={wallEditing.editingValue}
        onValueChange={wallEditing.setEditingValue}
        onCommit={commitEdit}
        onCancel={cancelEdit}
      />
    </div>
  );
};

export default GridCanvas;
