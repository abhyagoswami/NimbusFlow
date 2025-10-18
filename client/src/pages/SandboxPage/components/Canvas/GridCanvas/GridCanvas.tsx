import React, { useRef, useEffect, useCallback, useState } from "react";
import { Stage } from "react-konva";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { toast } from "sonner";
import type { Mode } from "@/types/Mode";
import { useSeating } from "@/pages/SandboxPage/contexts/SeatingContext";
import type { Project } from "@/types/Project";
import type { Text, FloorPlanData } from "@/types/Konva";
import { ProjectHeader } from "@/pages/SandboxPage/components/Canvas/ProjectHeader";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type Konva from "konva";

// Layer components
import { GridLayer } from "./layers/GridLayer";
import { ImagesLayer } from "./layers/ImagesLayer";
import { WallsLayer } from "./layers/WallsLayer";
import { TablesLayer } from "./layers/TablesLayer";
import { TextLayer } from "./layers/TextLayer";
import { WallEditorOverlay } from "./overlays/WallEditorOverlay";
import { TextEditor } from "./overlays/TextEditor";
import CanvasControls from "./ui/CanvasControls";
import SecondaryCanvasControls from "./ui/SecondaryCanvasControls";
import { WidthHeightDisplay } from "./ui/WidthHeightDisplay";
import CurrentElementInfo from "./ui/CurrentElementInfo";
import { GuestPopupRenderer } from "./overlays/GuestPopupRenderer";

// Custom hooks
import { useWallDrawing } from "./hooks/useWallDrawing";
import { useWallEditing } from "./hooks/useWallEditing";
import { useTablePlacement } from "./hooks/useTablePlacement";
import { useTextPlacement } from "./hooks/useTextPlacement";
import { useCopyPaste } from "./hooks/useCopyPaste";

// hooks and utilities
import { useCanvasState } from "./hooks/useCanvasState";
import { useSceneObjects } from "./state/useSceneObjects";
import { useErrorHandling } from "./hooks/useErrorHandling";
import { useImages, type ImageTransform } from "./hooks/useImages";
import { useCoordinateUtils } from "./utils/coordinateUtils";
import { useViewUtils } from "./utils/viewUtils";
import { useKeyboardHandlers } from "./handlers/useKeyboardHandlers";
import { useMouseHandlers } from "./handlers/useMouseHandlers";
import { useStageClickHandler } from "./handlers/useStageClickHandler";
import { useTableHandlers } from "./handlers/useTableHandlers";
import { useWallHandlers } from "./handlers/useWallHandlers";
import { useGuestAssignment } from "./hooks/useGuestAssignment";
import { useTableContext } from "@/pages/SandboxPage/context/TableContext";
import { useVisualPreferences } from "@/hooks/useVisualPreferences";
import { useUpdateProject } from "@/hooks/useProjects";
import { GRID_SIZE, MIN_SCALE, MAX_SCALE, SCALE_BY } from "./utils/constants";
import { StatusChecker } from "@/pages/SandboxPage/components/Canvas/GridCanvas/ui/StatusChecker";
import { getCursorStyle } from "@/pages/SandboxPage/components/Canvas/GridCanvas/utils/getCursorStyle";

type ProjectSaveData = {
  title: string;
  description: string;
  status: "planning" | "active" | "completed" | "archived";
  starts_at: string;
  ends_at: string;
  timezone: string;
  venue_name: string;
  venue_address: string;
  venue_info: string;
};

type GridCanvasProps = {
  className?: string;
  tool: Tool;
  onToolChange: (tool: Tool) => void;
  activeTableId: string | null;
  mode: Mode;
  project: Project;
  onSaveProject: (updates: ProjectSaveData) => Promise<void> | void;
  onDeleteProject: () => Promise<void> | void;
};

const GridCanvas: React.FC<GridCanvasProps> = ({
  className,
  tool,
  onToolChange,
  activeTableId,
  mode,
  project,
  onSaveProject,
  onDeleteProject,
}) => {
  const stageRef = useRef<Konva.Stage>(null);
  const {
    selectedGuest,
    dropOnTable,
    getGuestsOnTable,
    unassign,
    unassignAllFromTable,
    setHighlightTable,
    cancelAssign,
    assignments, // this syncs up the assignments with the table data
  } = useSeating();
  const { tableTypes } = useTableContext();
  const updateProjectMutation = useUpdateProject();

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
  } = useSceneObjects(
    project.floorplandata.walls,
    project.floorplandata.tables,
  );

  const { error, showError } = useErrorHandling();

  const {
    fileInputRef,
    images,
    showImages,
    setShowImages,
    selectedImageId,
    triggerAddImage,
    handleImageChange,
    handleImageTransform,
    handleImageSelect,
    deleteImage,
  } = useImages(
    showError,
    (imageId: string) => {
      // Switch to image tool and select the new image when an image is added
      onToolChange("image");
      handleImageSelect(imageId);
    },
    project,
  );

  const {
    showAxisLines,
    setShowAxisLines,
    showGridLines,
    setShowGridLines,
    snapToGrid: snapToGridEnabled,
    setSnapToGrid: setSnapToGridEnabled,
    isLoaded: preferencesLoaded,
    resetToDefaults,
  } = useVisualPreferences();

  // Wall color state
  const [wallColor, setWallColor] = useState<string>("auto");

  // Text state
  const [texts, setTexts] = useState<Text[]>(project.floorplandata.texts || []);
  const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [textEditorPosition, setTextEditorPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  // Real-time transform data for CurrentElementInfo
  const [realTimeTransform, setRealTimeTransform] = useState<{
    imageId: string;
    transform: Partial<ImageTransform>;
  } | null>(null);

  // Handle real-time transform updates
  const handleRealTimeImageTransform = useCallback(
    (imageId: string, transform: Partial<ImageTransform>) => {
      setRealTimeTransform({ imageId, transform });
    },
    [],
  );

  // Clear real-time transform when transformation ends
  const handleImageTransformEnd = useCallback(
    (imageId: string, transform: Partial<ImageTransform>) => {
      setRealTimeTransform(null);
      handleImageTransform(imageId, transform);
    },
    [handleImageTransform],
  );

  // Utility hooks
  const { getWorldPointer, worldToScreen, snapToGrid } =
    useCoordinateUtils(stageRef);

  // Create conditional snap function based on user preference
  const conditionalSnapToGrid = useCallback(
    (point: { x: number; y: number }) => {
      return snapToGridEnabled ? snapToGrid(point) : point;
    },
    [snapToGrid, snapToGridEnabled],
  );
  const { resetView } = useViewUtils({ dim, setStageScale, setStagePos });

  // Guest assignment hook
  const { shouldShowPopup, assignedGuests, guestPopupPosition, closePopup } =
    useGuestAssignment({
      mode,
      tool,
      selectedGuest,
      selectedTableId,
      tables,
      getGuestsOnTable,
      worldToScreen,
      stageRef,
    });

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
          color: wall.color,
        },
      ]);
    },
    onError: showError,
    wallColor,
    snapToGrid: conditionalSnapToGrid,
  });

  // Table placement hook
  const tablePlacement = useTablePlacement({
    activeTableId,
    stageScale,
    gridSize: GRID_SIZE,
    onTablePlace: (table) => {
      setTables((prev) => [...prev, table]);
    },
    onError: showError,
    snapToGrid: conditionalSnapToGrid,
  });

  // Text placement hook will be defined after text handlers

  // Wall editing hook
  const wallEditing = useWallEditing({
    walls,
    gridSize: GRID_SIZE,
    stageScale,
    onWallUpdate: setWalls,
    worldToScreen,
  });

  // Copy-paste hook
  const copyPaste = useCopyPaste({
    selectedTableId,
    tables,
    onTableAdd: (table) => setTables((prev) => [...prev, table]),
    getWorldPointer,
    snapToGrid: conditionalSnapToGrid,
  });

  // Clear selected table when entering table placement mode
  useEffect(() => {
    if (activeTableId && tool === "table") {
      setSelectedTableId(null);
    }
  }, [activeTableId, tool, setSelectedTableId]);

  // Clear selected image when switching away from image tool
  useEffect(() => {
    if (tool !== "image" && selectedImageId) {
      handleImageSelect(null);
    }
  }, [tool, selectedImageId, handleImageSelect]);

  // Update wall editor position when transforms change
  useEffect(() => {
    wallEditing.updateEditorPosition();
  }, [stageScale, stagePos.x, stagePos.y, wallEditing]);

  // Provide table highlighting function to SeatingContext
  useEffect(() => {
    setHighlightTable(() => (tableId: string) => {
      setSelectedTableId(tableId);
    });

    // Cleanup function to remove the highlight function when component unmounts
    return () => {
      setHighlightTable(null);
    };
  }, [setHighlightTable, setSelectedTableId]);

  useEffect(() => {
    setTables((prevTables) => {
      return prevTables.map((table) => {
        const assignedGuestIds = Object.values(assignments)
          .filter((assignment) => assignment.tableId === table.id)
          .map((assignment) => assignment.guestId);

        const currentAssignedGuests = table.assignedGuests ?? [];
        const hasChanged =
          assignedGuestIds.length !== currentAssignedGuests.length ||
          !assignedGuestIds.every((id) => currentAssignedGuests.includes(id));

        if (hasChanged) {
          return {
            ...table,
            assignedGuests: assignedGuestIds,
            assignedCount: assignedGuestIds.length,
          };
        }

        return table;
      });
    });
  }, [assignments, setTables]);

  // Erase handlers
  const handleEraseTable = useCallback(
    (tableId: string) => {
      // Unassign all guests from this table first
      unassignAllFromTable(tableId);
      setTables((prev) => prev.filter((table) => table.id !== tableId));
      // Clear selection if the erased table was selected
      setSelectedTableId((prev) => (prev === tableId ? null : prev));
      toast.success("Table deleted");
    },
    [setTables, setSelectedTableId, unassignAllFromTable],
  );

  // Mouse and stage handlers will be defined after text placement hook

  // Enhanced stage click handler will be defined after stage click handler

  const { handleTableSelect, handleTableChange } = useTableHandlers({
    tool,
    setSelectedTableId,
    setTables,
  });

  // Enhanced table select handler to show guest popup
  const handleEnhancedTableSelect = useCallback(
    (tableId: string) => {
      if (mode === "assign" && selectedGuest) {
        dropOnTable(tableId);
        return;
      }

      // Handle normal table selection
      handleTableSelect(tableId);

      // Update popup position is now handled by useGuestAssignment hook
    },
    [mode, selectedGuest, dropOnTable, handleTableSelect],
  );

  const { handleDeleteLastWall, startEditingWall, commitEdit } =
    useWallHandlers({
      wallDrawing,
      wallEditing,
      setWalls,
      wallColor,
    });

  // Erase handlers
  const handleEraseWall = useCallback(
    (wallId: string) => {
      setWalls((prev) => prev.filter((wall) => wall.id !== wallId));
      toast.success("Wall deleted");
    },
    [setWalls],
  );

  // Text handlers
  const handleTextSelect = useCallback((textId: string) => {
    setSelectedTextId(textId);
  }, []);

  const handleTextTransform = useCallback(
    (textId: string, updates: Partial<Text>) => {
      setTexts((prev) =>
        prev.map((text) =>
          text.id === textId ? { ...text, ...updates } : text,
        ),
      );
    },
    [],
  );

  const startEditingText = useCallback(
    (textId: string) => {
      const text = texts.find((t) => t.id === textId);
      if (!text) return;

      const screenPos = worldToScreen({ x: text.x, y: text.y });
      setEditingTextId(textId);
      setTextEditorPosition(screenPos);
    },
    [texts, worldToScreen],
  );

  const handleTextDoubleClick = useCallback(
    (textId: string) => {
      startEditingText(textId);
    },
    [startEditingText],
  );

  const handleTextSave = useCallback(
    (updates: Partial<Text>) => {
      if (!editingTextId) return;

      setTexts((prev) =>
        prev.map((text) =>
          text.id === editingTextId ? { ...text, ...updates } : text,
        ),
      );
      setEditingTextId(null);
      setTextEditorPosition(null);
    },
    [editingTextId],
  );

  const handleTextCancel = useCallback(() => {
    setEditingTextId(null);
    setTextEditorPosition(null);
  }, []);

  const handleTextDelete = useCallback(
    (textId: string) => {
      setTexts((prev) => prev.filter((text) => text.id !== textId));
      if (selectedTextId === textId) {
        setSelectedTextId(null);
      }
      toast.success("Text deleted");
    },
    [selectedTextId],
  );

  // Text placement hook
  const textPlacement = useTextPlacement({
    tool,
    onTextCreate: (textData) => {
      const newText: Text = {
        id: `text-${Date.now()}`,
        ...textData,
      };
      setTexts((prev) => [...prev, newText]);
      // Auto-select and start editing the new text
      setSelectedTextId(newText.id);
      // Switch to select tool after creating text
      onToolChange("select");
      // Start editing immediately with the new text data
      const screenPos = worldToScreen({ x: newText.x, y: newText.y });
      setEditingTextId(newText.id);
      setTextEditorPosition(screenPos);
    },
    onError: showError,
    snapToGrid: conditionalSnapToGrid,
    theme: effectiveTheme,
    onToolChange,
    onStartEditing: startEditingText,
  });

  // Mouse and stage handlers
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
      tablePlacement,
      textPlacement,
    });

  const { handleStageClick } = useStageClickHandler({
    tool,
    activeTableId,
    getWorldPointer,
    snapToGrid: conditionalSnapToGrid,
    wallDrawing,
    tablePlacement,
    textPlacement,
    setSelectedTableId,
    setSelectedTextId,
    setTables,
  });

  // Enhanced stage click handler to also close popup and deselect floorplan
  const handleEnhancedStageClick = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent>) => {
      handleStageClick(e);
      // Close guest popup when clicking on empty space, but keep table selected
      if (shouldShowPopup) {
        closePopup();
      }
      // Deselect image when clicking on empty space
      if (selectedImageId) {
        handleImageSelect(null);
      }
    },
    [
      handleStageClick,
      shouldShowPopup,
      closePopup,
      selectedImageId,
      handleImageSelect,
    ],
  );

  // Handler hooks
  const { cancelEdit } = useKeyboardHandlers({
    wallDrawing,
    wallEditing,
    copyPaste,
    tablePlacement,
    activeTableId,
    currentTool: tool,
    onToolChange,
    selectedTableId,
    selectedTextId,
    onDeleteTable: handleEraseTable,
    onDeleteText: handleTextDelete,
    onEditText: startEditingText,
    cancelAssign,
    hasSelectedGuest: !!selectedGuest,
    selectedImageId,
    onDeleteImage: deleteImage,
  });

  const handleSaveFloorPlanData = useCallback(async () => {
    try {
      // Convert PlacedTable[] back to Table[] format for saving
      const tablesToSave = tables.map((table) => ({
        id: table.id,
        typeId: table.typeId,
        x: table.x,
        y: table.y,
        rotation: table.rotation,
        assignedCount: table.assignedCount,
        customWidth: table.customWidth,
        customHeight: table.customHeight,
        assignedGuests: table.assignedGuests ?? [],
      }));

      const updatedFloorPlanData: FloorPlanData = {
        walls,
        tables: tablesToSave,
        customTables: tableTypes,
        texts,
        // ! Saving Images not supported final.
      };
      console.log("updatedFloorPlanData", updatedFloorPlanData);
      // Update the project with the new floorplan data
      await updateProjectMutation.mutateAsync({
        id: project.id,
        data: {
          floorplandata: updatedFloorPlanData,
        },
      });

      toast.success("Floor plan saved successfully!");
    } catch (error) {
      console.error("Failed to save floor plan:", error);
      toast.error("Failed to save floor plan. Please try again.");
    }
  }, [walls, tables, project, texts, updateProjectMutation, tableTypes]);

  console.log("project", project);
  console.log("tables", tables);

  return (
    <div
      ref={hostRef}
      className={cn(
        "relative w-full h-full min-h-0 overflow-hidden bg-gray-50 dark:bg-slate-900",
        getCursorStyle(isPanning, tool, mode, !!selectedGuest),
        className,
      )}
    >
      {error && (
        <div className="absolute top-2 left-1/2 z-20 -translate-x-1/2 rounded-md border bg-destructive/10 text-destructive px-3 py-1 text-sm shadow">
          {error}
        </div>
      )}

      <div className="absolute top-2 left-2 z-10 pointer-events-auto flex flex-col gap-2">
        <ProjectHeader
          project={project}
          onSave={onSaveProject}
          onDelete={onDeleteProject}
        />
        <StatusChecker
          tool={tool}
          drawingMode={wallDrawing.drawingMode}
          activeTableId={activeTableId}
          isPlacingTable={!!tablePlacement.previewTable}
          selectedTableId={selectedTableId}
          selectedTextId={selectedTextId}
          mode={mode}
          selectedGuestName={selectedGuest?.name || null}
          selectedImageId={selectedImageId}
        />
      </div>

      {/* Top-right controls container */}
      <div className="absolute top-3 right-3 z-10 pointer-events-auto flex flex-col items-end gap-3">
        <CanvasControls
          tool={tool}
          onToolChange={onToolChange}
          zoomPercent={Math.round(stageScale * 100)}
          onZoomIn={() =>
            setStageScale((s) => Math.min(MAX_SCALE, s * SCALE_BY))
          }
          onZoomOut={() =>
            setStageScale((s) => Math.max(MIN_SCALE, s / SCALE_BY))
          }
          onDelete={handleDeleteLastWall}
          resetScreen={resetView}
          onAddImage={triggerAddImage}
          canToggleImages={images.length > 0}
          showImages={showImages}
          onToggleImages={() => setShowImages((s) => !s)}
          wallColor={wallColor}
          onWallColorChange={setWallColor}
        />

        <SecondaryCanvasControls
          showAxisLines={showAxisLines}
          onToggleAxisLines={setShowAxisLines}
          showGridLines={showGridLines}
          onToggleGridLines={setShowGridLines}
          snapToGrid={snapToGridEnabled}
          onToggleSnapToGrid={setSnapToGridEnabled}
          onResetToDefaults={resetToDefaults}
        />
      </div>

      {/* Bottom left positioned absolutely. */}
      <WidthHeightDisplay
        width={Math.round(dim.w / (GRID_SIZE * stageScale))}
        height={Math.round(dim.h / (GRID_SIZE * stageScale))}
        handleSaveFloorPlanData={handleSaveFloorPlanData}
        isSaving={updateProjectMutation.isPending}
      />

      {/* Bottom right positioned absolutely - Current Element Info */}
      <CurrentElementInfo
        className="absolute bottom-2 right-2 z-10 pointer-events-auto"
        selectedTable={
          selectedTableId ? tables.find((t) => t.id === selectedTableId) : null
        }
        previewTable={tablePlacement.previewTable}
        previewTableType={tablePlacement.previewTableType}
        onTableChange={handleTableChange}
        selectedImage={
          selectedImageId
            ? (() => {
                const baseImage = images.find(
                  (img) => img.id === selectedImageId,
                );
                if (!baseImage) return null;

                // If we have real-time transform data for this image, merge it
                if (
                  realTimeTransform &&
                  realTimeTransform.imageId === selectedImageId
                ) {
                  return {
                    ...baseImage,
                    transform: {
                      ...baseImage.transform,
                      ...realTimeTransform.transform,
                    },
                  };
                }

                return baseImage;
              })()
            : null
        }
      />

      {/* image upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageChange}
      />

      {!preferencesLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm">
          <div className="text-sm text-muted-foreground">
            Loading preferences...
          </div>
        </div>
      )}

      {dim.w > 0 && dim.h > 0 && preferencesLoaded && (
        <Stage
          ref={stageRef}
          width={dim.w}
          height={dim.h}
          scaleX={stageScale}
          scaleY={stageScale}
          x={stagePos.x}
          y={stagePos.y}
          draggable={false} // Don't make stage draggable - only individual objects should be draggable
          onClick={handleEnhancedStageClick}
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
            showAxisLines={showAxisLines}
            showGridLines={showGridLines}
          />

          {/* IMAGES LAYER */}
          <ImagesLayer
            images={images}
            show={showImages}
            selectedImageId={selectedImageId}
            tool={tool}
            onTransform={handleImageTransformEnd}
            onSelect={handleImageSelect}
            onDelete={deleteImage}
            onRealTimeTransform={handleRealTimeImageTransform}
          />

          {/* WALLS LAYER */}
          <WallsLayer
            walls={walls}
            draftWall={wallDrawing.draftWall}
            hoverAnchor={wallDrawing.hoverAnchor}
            editingWallId={wallEditing.editingWallId}
            gridSize={GRID_SIZE}
            stageScale={stageScale}
            theme={effectiveTheme}
            tool={tool}
            drawingMode={wallDrawing.drawingMode}
            isDragging={wallDrawing.isDragging}
            onWallDoubleClick={startEditingWall}
            onWallErase={handleEraseWall}
            wallColor={wallColor}
          />

          {/* TABLES LAYER */}
          <TablesLayer
            tables={tables}
            selectedTableId={selectedTableId}
            tool={tool}
            mode={mode}
            selectedGuest={selectedGuest}
            previewTable={tablePlacement.previewTable}
            previewTableType={tablePlacement.previewTableType}
            onTableSelect={handleEnhancedTableSelect}
            onTableChange={handleTableChange}
            onDropOnTable={(tableId: string) => {
              // Find the table type to get capacity
              const table = tables.find((t) => t.id === tableId);
              const tableType = table
                ? tableTypes.find((tt) => tt.id === table.typeId)
                : null;
              const capacity = tableType?.capacity;

              dropOnTable(tableId, capacity);
            }}
            onTableErase={handleEraseTable}
          />

          {/* TEXT LAYER */}
          <TextLayer
            texts={texts}
            selectedTextId={selectedTextId}
            tool={tool}
            theme={effectiveTheme}
            onTextSelect={handleTextSelect}
            onTextTransform={handleTextTransform}
            onTextDoubleClick={handleTextDoubleClick}
            onTextDelete={handleTextDelete}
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

      {/* TEXT EDITOR OVERLAY */}
      {editingTextId && textEditorPosition && (
        <TextEditor
          text={texts.find((t) => t.id === editingTextId)!}
          screenPosition={textEditorPosition}
          onSave={handleTextSave}
          onCancel={handleTextCancel}
          theme={effectiveTheme}
        />
      )}

      {/* ASSIGNED GUESTS POPUP */}
      <GuestPopupRenderer
        shouldShow={!!shouldShowPopup}
        guests={assignedGuests}
        tableId={selectedTableId}
        position={guestPopupPosition}
        onUnassignGuest={unassign}
        onClose={closePopup}
      />
    </div>
  );
};

export default GridCanvas;
