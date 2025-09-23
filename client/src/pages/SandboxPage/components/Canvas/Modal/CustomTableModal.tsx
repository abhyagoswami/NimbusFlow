import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Circle, Square } from "lucide-react";
import type { TableKind } from "@/types/tables";

const GRID_SIZE = 40; // 1 grid unit = 40 pixels

interface CustomTableFormData {
  name: string;
  capacity: number;
  kind: TableKind;
  width: number;
  height: number;
  fill: string;
  stroke: string;
}

interface CustomTableModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (tableData: Omit<CustomTableFormData, "id">) => void;
}

export const CustomTableModal: React.FC<CustomTableModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [formData, setFormData] = useState<CustomTableFormData>({
    name: "",
    capacity: 4,
    kind: "round",
    width: 2.0, // 2.0 grid units (80px)
    height: 2.0, // 2.0 grid units (80px)
    fill: "#e3f2fd",
    stroke: "#1976d2",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof CustomTableFormData, string>>
  >({});

  const handleInputChange = (
    field: keyof CustomTableFormData,
    value: string | number,
  ) => {
    setFormData((prev) => {
      const newData = {
        ...prev,
        [field]: value,
      };

      // For round tables, sync height with width (diameter)
      if (field === "width" && prev.kind === "round") {
        newData.height = value as number;
      } else if (field === "kind" && value === "round") {
        // When switching to round, make height equal to width
        newData.height = prev.width;
      }

      return newData;
    });

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CustomTableFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Table name is required";
    }

    if (formData.capacity < 0) {
      newErrors.capacity = "Capacity cannot be negative";
    }

    if (formData.width < 0.5) {
      newErrors.width = "Width must be at least 0.5 grid units";
    }

    if (formData.height < 0.5) {
      newErrors.height = "Height must be at least 0.5 grid units";
    }

    if (!formData.fill) {
      newErrors.fill = "Fill color is required";
    }

    if (!formData.stroke) {
      newErrors.stroke = "Stroke color is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // For round tables, ensure height equals width (diameter)
      // Convert grid units to pixels for storage
      const finalFormData = {
        ...formData,
        width: formData.width * GRID_SIZE,
        height:
          (formData.kind === "round" ? formData.width : formData.height) *
          GRID_SIZE,
      };

      onSubmit(finalFormData);
      onClose();
      // Reset form
      setFormData({
        name: "",
        capacity: 4,
        kind: "round",
        width: 2.0,
        height: 2.0,
        fill: "#e3f2fd",
        stroke: "#1976d2",
      });
      setErrors({});
    }
  };

  const handleClose = () => {
    onClose();
    setErrors({});
  };

  const IconComponent = formData.kind === "round" ? Circle : Square;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[85vh] flex flex-col p-0">
        <DialogHeader className="px-6 pt-6 pb-2 shrink-0">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <IconComponent className="h-6 w-6" />
            Create Custom Table
          </DialogTitle>
          <DialogDescription>
            Design your own table with custom dimensions, colors, and seating
            capacity.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="px-6 h-[50vh] overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-6 pb-4">
            {/* Table Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Table Information</h3>

              <div className="space-y-2">
                <Label htmlFor="tableName">Table Name *</Label>
                <Input
                  id="tableName"
                  placeholder="e.g., VIP Table, Main Table..."
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity">Seating Capacity *</Label>
                <Input
                  id="capacity"
                  type="number"
                  min="0"
                  max="20"
                  value={formData.capacity}
                  onChange={(e) =>
                    handleInputChange("capacity", parseInt(e.target.value) || 0)
                  }
                  className={errors.capacity ? "border-red-500" : ""}
                />
                {errors.capacity && (
                  <p className="text-sm text-red-500">{errors.capacity}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="tableShape">Table Shape *</Label>
                  <Select
                    value={formData.kind}
                    onValueChange={(value: TableKind) =>
                      handleInputChange("kind", value)
                    }
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="round">
                        <div className="flex items-center gap-2">
                          <Circle className="h-4 w-4" />
                          Round Table
                        </div>
                      </SelectItem>
                      <SelectItem value="rect">
                        <div className="flex items-center gap-2">
                          <Square className="h-4 w-4" />
                          Rectangle Table
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator />

            {/* Dimensions Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Dimensions</h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="width">
                    {formData.kind === "round" ? "Diameter" : "Width"} (grid
                    units) *
                  </Label>
                  <Input
                    id="width"
                    type="number"
                    min="0.5"
                    max="7.5"
                    step="0.1"
                    value={formData.width}
                    onChange={(e) =>
                      handleInputChange(
                        "width",
                        parseFloat(e.target.value) || 0,
                      )
                    }
                    className={errors.width ? "border-red-500" : ""}
                  />
                  {errors.width && (
                    <p className="text-sm text-red-500">{errors.width}</p>
                  )}
                </div>

                {formData.kind === "rect" && (
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (grid units) *</Label>
                    <Input
                      id="height"
                      type="number"
                      min="0.5"
                      max="7.5"
                      step="0.1"
                      value={formData.height}
                      onChange={(e) =>
                        handleInputChange(
                          "height",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                      className={errors.height ? "border-red-500" : ""}
                    />
                    {errors.height && (
                      <p className="text-sm text-red-500">{errors.height}</p>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  <strong>Grid units:</strong> 1 unit = 40 pixels on screen at
                  default zoom.
                  {formData.kind === "round"
                    ? " For round tables, diameter is used for both width and height."
                    : ""}
                </p>
                <p className="text-xs text-muted-foreground">
                  Current size: {formData.width * GRID_SIZE}×
                  {formData.kind === "round"
                    ? formData.width * GRID_SIZE
                    : formData.height * GRID_SIZE}{" "}
                  pixels
                </p>
              </div>
            </div>

            <Separator />

            {/* Colors Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Colors</h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fillColor">Fill Color *</Label>
                  <div className="flex gap-2">
                    <Input
                      id="fillColor"
                      type="color"
                      value={formData.fill}
                      onChange={(e) =>
                        handleInputChange("fill", e.target.value)
                      }
                      className="w-16 h-10 p-1 border rounded"
                    />
                    <Input
                      type="text"
                      value={formData.fill}
                      onChange={(e) =>
                        handleInputChange("fill", e.target.value)
                      }
                      placeholder="#e3f2fd"
                      className={`flex-1 ${errors.fill ? "border-red-500" : ""}`}
                    />
                  </div>
                  {errors.fill && (
                    <p className="text-sm text-red-500">{errors.fill}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="strokeColor">Border Color *</Label>
                  <div className="flex gap-2">
                    <Input
                      id="strokeColor"
                      type="color"
                      value={formData.stroke}
                      onChange={(e) =>
                        handleInputChange("stroke", e.target.value)
                      }
                      className="w-16 h-10 p-1 border rounded"
                    />
                    <Input
                      type="text"
                      value={formData.stroke}
                      onChange={(e) =>
                        handleInputChange("stroke", e.target.value)
                      }
                      placeholder="#1976d2"
                      className={`flex-1 ${errors.stroke ? "border-red-500" : ""}`}
                    />
                  </div>
                  {errors.stroke && (
                    <p className="text-sm text-red-500">{errors.stroke}</p>
                  )}
                </div>
              </div>
            </div>

            <Separator />

            {/* Preview Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Preview</h3>
              <div className="flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-center">
                  <div className="mb-2">
                    {formData.kind === "round" ? (
                      <div
                        style={{
                          width: Math.min(formData.width * 20, 60),
                          height: Math.min(formData.width * 20, 60),
                          backgroundColor: formData.fill,
                          border: `2px solid ${formData.stroke}`,
                          borderRadius: "50%",
                          margin: "0 auto",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: Math.min(formData.width * 20, 80),
                          height: Math.min(formData.height * 20, 40),
                          backgroundColor: formData.fill,
                          border: `2px solid ${formData.stroke}`,
                          borderRadius: "4px",
                          margin: "0 auto",
                        }}
                      />
                    )}
                  </div>
                  <p className="text-sm font-medium">
                    {formData.name || "Custom Table"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formData.capacity} seat{formData.capacity !== 1 ? "s" : ""}{" "}
                    •{" "}
                    {formData.kind === "round"
                      ? `${formData.width} units diameter`
                      : `${formData.width}×${formData.height} units`}
                  </p>
                </div>
              </div>
            </div>
          </form>
        </ScrollArea>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 p-6 pt-4 border-t bg-background shrink-0">
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            className="bg-primary hover:bg-primary/90"
            onClick={handleSubmit}
          >
            Create Table
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
