import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import type { PlacedTable, TableType } from "@/types/tables";
import { useTableContext } from "@/pages/SandboxPage/context/TableContext";
import { GRID_SIZE } from "@/pages/SandboxPage/components/Canvas/GridCanvas/utils/constants";
import { Input } from "@/components/ui/input";
import type { CanvasImage } from "@/pages/SandboxPage/components/Canvas/GridCanvas/hooks/useImages";

interface CurrentElementInfoProps {
  className?: string;
  selectedTable?: PlacedTable | null;
  previewTable?: PlacedTable | null;
  previewTableType?: TableType | null;
  onTableChange?: (table: PlacedTable) => void;
  selectedImage?: CanvasImage | null;
}

const CurrentElementInfo: React.FC<CurrentElementInfoProps> = ({
  className,
  selectedTable,
  previewTable,
  previewTableType,
  onTableChange,
  selectedImage,
}) => {
  const { tableTypes } = useTableContext();

  // Local state for dimension inputs (must be declared before any early returns)
  const [editingWidth, setEditingWidth] = useState<string>("");
  const [editingHeight, setEditingHeight] = useState<string>("");
  const [isEditingWidth, setIsEditingWidth] = useState(false);
  const [isEditingHeight, setIsEditingHeight] = useState(false);

  // Determine which table to display info for
  const table = selectedTable || previewTable;
  const tableType = table
    ? selectedTable
      ? tableTypes.find((t) => t.id === table.typeId)
      : previewTableType
    : null;

  // Get table dimensions (use custom dimensions if available, otherwise default)
  const width =
    table && "customWidth" in table && table.customWidth !== undefined
      ? table.customWidth
      : tableType?.width || 0;
  const height =
    table && "customHeight" in table && table.customHeight !== undefined
      ? table.customHeight
      : tableType?.height || 0;

  // Convert world coordinates to grid coordinates for display consistency
  const gridX = table ? Math.round(table.x / GRID_SIZE) : 0;
  const gridY = table ? Math.round(-table.y / GRID_SIZE) : 0; // Negative because Y is flipped in screen coordinates

  // Convert dimensions to grid units for consistency
  const gridWidth = Math.round((width / GRID_SIZE) * 10) / 10; // Keep one decimal place
  const gridHeight = Math.round((height / GRID_SIZE) * 10) / 10;

  // Update local state when table changes
  useEffect(() => {
    if (table && tableType) {
      setEditingWidth(gridWidth.toString());
      setEditingHeight(gridHeight.toString());
    }
  }, [gridWidth, gridHeight, table, tableType]);

  // Don't render if no table is selected/being placed and no image is selected
  if ((!table || !tableType) && !selectedImage) {
    return null;
  }

  // If we have a selected image, show image info instead
  if (selectedImage) {
    let centerX, centerY;

    // Use real-time center position if available, otherwise calculate it
    if (
      selectedImage.transform.centerX !== undefined &&
      selectedImage.transform.centerY !== undefined
    ) {
      // Use the actual center position from real-time updates
      centerX = selectedImage.transform.centerX;
      centerY = selectedImage.transform.centerY;
    } else {
      // Calculate center position accounting for rotation
      const width =
        selectedImage.transform.width * selectedImage.transform.scaleX;
      const height =
        selectedImage.transform.height * selectedImage.transform.scaleY;
      const rotation = selectedImage.transform.rotation;

      // For rotated images, we need to calculate where the center actually is
      if (rotation !== 0) {
        // Calculate center considering rotation around top-left corner
        const halfWidth = width / 2;
        const halfHeight = height / 2;

        // Convert rotation to radians
        const radians = (rotation * Math.PI) / 180;

        // Calculate rotated center position
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);

        // Rotate the center point around the top-left corner
        centerX =
          selectedImage.transform.x + halfWidth * cos - halfHeight * sin;
        centerY =
          selectedImage.transform.y + halfWidth * sin + halfHeight * cos;
      } else {
        // No rotation - simple center calculation
        centerX = selectedImage.transform.x + width / 2;
        centerY = selectedImage.transform.y + height / 2;
      }
    }

    const imageGridX = Math.round(centerX / GRID_SIZE);
    const imageGridY = Math.round(-centerY / GRID_SIZE);
    const imageGridWidth =
      Math.round((selectedImage.transform.width / GRID_SIZE) * 10) / 10;
    const imageGridHeight =
      Math.round((selectedImage.transform.height / GRID_SIZE) * 10) / 10;
    const imageRotation = Math.round(selectedImage.transform.rotation);

    return (
      <div
        className={cn(
          "rounded-md border bg-background/95 backdrop-blur-sm p-3 shadow-sm text-sm",
          "min-w-[225px]",
          className,
        )}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-cyan-500" />
          <span className="font-medium text-foreground">Selected Image</span>
        </div>

        <div className="space-y-1.5">
          {/* Image ID */}
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">ID:</span>
            <span className="font-mono text-xs">
              {selectedImage.id.split("-").pop()}
            </span>
          </div>

          {/* Position */}
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Position:</span>
            <span className="font-mono text-xs">
              ({imageGridX}, {imageGridY})
            </span>
          </div>

          {/* Dimensions */}
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Size:</span>
            <span className="font-mono text-xs">
              {imageGridWidth} × {imageGridHeight} units
            </span>
          </div>

          {/* Original dimensions */}
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Original:</span>
            <span className="font-mono text-xs">
              {selectedImage.image.naturalWidth} ×{" "}
              {selectedImage.image.naturalHeight} px
            </span>
          </div>

          {/* Scale */}
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Scale:</span>
            <span className="font-mono text-xs">
              {Math.round(selectedImage.transform.scaleX * 100)}% ×{" "}
              {Math.round(selectedImage.transform.scaleY * 100)}%
            </span>
          </div>

          {/* Rotation */}
          {imageRotation !== 0 && (
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Rotation:</span>
              <span className="font-mono text-xs">{imageRotation}°</span>
            </div>
          )}
        </div>

        <div className="border-t pt-2 mt-2">
          <div className="text-xs text-muted-foreground opacity-75">
            Drag to move • Drag corners to resize <br /> Drag rotation handle to
            rotate
          </div>
        </div>
      </div>
    );
  }

  // At this point, we know table and tableType are not null because of the early return above
  if (!table || !tableType) {
    return null;
  }

  const isPreview = !!previewTable;
  const canEdit = !!selectedTable && !!onTableChange;
  const isRound = tableType.kind === "round";

  const handleWidthChange = (value: string) => {
    setEditingWidth(value);
  };

  const handleHeightChange = (value: string) => {
    setEditingHeight(value);
  };

  const commitWidthChange = () => {
    if (!canEdit || !selectedTable) return;

    const newGridWidth = parseFloat(editingWidth);
    if (isNaN(newGridWidth) || newGridWidth <= 0) {
      // Reset to current value if invalid
      setEditingWidth(gridWidth.toString());
      setIsEditingWidth(false);
      return;
    }

    // Convert grid units back to world coordinates
    const newWorldWidth = newGridWidth * GRID_SIZE;

    const updatedTable: PlacedTable = {
      ...selectedTable,
      customWidth: newWorldWidth,
      // For round tables, keep width and height equal
      ...(isRound && { customHeight: newWorldWidth }),
    };

    onTableChange(updatedTable);
    setIsEditingWidth(false);
  };

  const commitHeightChange = () => {
    if (!canEdit || !selectedTable || isRound) return;

    const newGridHeight = parseFloat(editingHeight);
    if (isNaN(newGridHeight) || newGridHeight <= 0) {
      // Reset to current value if invalid
      setEditingHeight(gridHeight.toString());
      setIsEditingHeight(false);
      return;
    }

    // Convert grid units back to world coordinates
    const newWorldHeight = newGridHeight * GRID_SIZE;

    const updatedTable: PlacedTable = {
      ...selectedTable,
      customHeight: newWorldHeight,
    };

    onTableChange(updatedTable);
    setIsEditingHeight(false);
  };

  const handleWidthKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      commitWidthChange();
    } else if (e.key === "Escape") {
      setEditingWidth(gridWidth.toString());
      setIsEditingWidth(false);
    }
  };

  const handleHeightKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      commitHeightChange();
    } else if (e.key === "Escape") {
      setEditingHeight(gridHeight.toString());
      setIsEditingHeight(false);
    }
  };

  return (
    <div
      className={cn(
        "rounded-md border bg-background/95 backdrop-blur-sm p-3 shadow-sm text-sm",
        "min-w-[225px]",
        className,
      )}
    >
      <div className="flex items-center gap-2 mb-2">
        <div
          className={cn(
            "w-2 h-2 rounded-full",
            isPreview ? "bg-blue-500" : "bg-green-500",
          )}
        />
        <span className="font-medium text-foreground">
          {isPreview ? "Placing" : "Selected"}
        </span>
      </div>

      <div className="space-y-1.5">
        {/* Table Name */}
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Type:</span>
          <span className="font-medium">{tableType.name}</span>
        </div>

        {/* Position */}
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Position:</span>
          <span className="font-mono text-xs">
            ({gridX}, {gridY})
          </span>
        </div>

        {/* Dimensions */}
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">Size:</span>
          <span className="font-mono text-xs">
            {gridWidth} × {gridHeight} units
          </span>
        </div>

        {/* Rotation */}
        {(table.rotation ?? 0) !== 0 && (
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Rotation:</span>
            <span className="font-mono text-xs">
              {Math.round(table.rotation ?? 0)}°
            </span>
          </div>
        )}

        {/* Editable dimensions section */}
        <div className="border-t pt-2 mt-2">
          <div className="text-xs text-muted-foreground mb-1">
            Dimensions (grid units):
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1 items-center">
              <label className="text-xs text-muted-foreground">Width</label>
              {canEdit && isEditingWidth ? (
                <Input
                  type="text"
                  value={editingWidth}
                  onChange={(e) => handleWidthChange(e.target.value)}
                  onBlur={commitWidthChange}
                  onKeyDown={handleWidthKeyDown}
                  className="px-2 py-1 border rounded text-xs font-mono bg-background focus:ring-1 focus:ring-blue-500 focus:outline-none w-[110px] text-center"
                  autoFocus
                />
              ) : (
                <Input
                  className={cn(
                    "px-2 py-1 border rounded text-xs font-mono w-[110px] text-center",
                    canEdit
                      ? "bg-background cursor-text hover:bg-muted/50 transition-colors"
                      : "bg-muted/50",
                  )}
                  onClick={() => canEdit && setIsEditingWidth(true)}
                  value={gridWidth}
                  readOnly
                ></Input>
              )}
            </div>
            <div className="flex flex-col gap-1 items-center">
              <label className="text-xs text-muted-foreground">
                {isRound ? "Height" : "Height"}
              </label>
              {canEdit && isEditingHeight && !isRound ? (
                <Input
                  type="text"
                  value={editingHeight}
                  onChange={(e) => handleHeightChange(e.target.value)}
                  onBlur={commitHeightChange}
                  onKeyDown={handleHeightKeyDown}
                  className="px-2 py-1 border rounded text-xs font-mono bg-background focus:ring-1 focus:ring-blue-500 focus:outline-none w-[110px] text-center"
                  autoFocus
                />
              ) : (
                <Input
                  className={cn(
                    "px-2 py-1 border rounded text-xs font-mono w-[110px] text-center",
                    canEdit && !isRound
                      ? "bg-background cursor-text hover:bg-muted/50 transition-colors"
                      : "bg-muted/50",
                  )}
                  onClick={() =>
                    canEdit && !isRound && setIsEditingHeight(true)
                  }
                  value={gridHeight}
                  readOnly
                  disabled={isRound}
                ></Input>
              )}
            </div>
          </div>
          {canEdit ? (
            <div className="text-xs text-muted-foreground mt-1 opacity-75">
              Click to edit • Enter to save • Esc to cancel
            </div>
          ) : (
            <div className="text-xs text-muted-foreground mt-1 opacity-75">
              {isPreview ? "Place table to edit dimensions" : "Read-only"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CurrentElementInfo;
