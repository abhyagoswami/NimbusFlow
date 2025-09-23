import React, { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { Text } from "@/types/Konva";

interface TextEditorProps {
  text: Text;
  screenPosition: { x: number; y: number };
  onSave: (updates: Partial<Text>) => void;
  onCancel: () => void;
  theme: "light" | "dark";
}

const FONT_SIZES = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64];
const FONT_FAMILIES = [
  "Arial",
  "Helvetica",
  "Times New Roman",
  "Courier New",
  "Georgia",
  "Verdana",
];

export const TextEditor: React.FC<TextEditorProps> = ({
  text,
  screenPosition,
  onSave,
  onCancel,
  theme,
}) => {
  const [textValue, setTextValue] = useState(text.text);
  const [fontSize, setFontSize] = useState(text.fontSize || 16);
  const [fontFamily, setFontFamily] = useState(text.fontFamily || "Arial");
  const [color, setColor] = useState(
    text.fill || (theme === "dark" ? "#ffffff" : "#000000"),
  );
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  // Update state when text prop changes (e.g., after transform)
  useEffect(() => {
    setTextValue(text.text);
    setFontSize(text.fontSize || 16);
    setFontFamily(text.fontFamily || "Arial");
    setColor(text.fill || (theme === "dark" ? "#ffffff" : "#000000"));
  }, [text.text, text.fontSize, text.fontFamily, text.fill, theme]);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Focus the textarea when component mounts
    const focusTextarea = () => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.select();
      }
    };

    // Use a small delay to ensure the textarea is fully rendered
    const timeoutId = setTimeout(focusTextarea, 10);

    return () => clearTimeout(timeoutId);
  }, []);

  const handleSave = useCallback(() => {
    const updates: Partial<Text> = {
      text: textValue.trim() || "Text",
      fontSize,
      fontFamily,
      fill: color,
    };
    onSave(updates);
  }, [textValue, fontSize, fontFamily, color, onSave]);

  useEffect(() => {
    // Handle clicks outside to save
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      // Check if click is inside the TextEditor container
      if (containerRef.current && containerRef.current.contains(target)) {
        return;
      }

      // Don't auto-save if a select is currently open
      if (isSelectOpen) {
        return;
      }

      // Check if click is on a Select dropdown or its content
      // This includes the dropdown trigger, content, and items
      if (
        target.closest('[role="combobox"]') || // Select trigger
        target.closest('[role="listbox"]') || // Select content
        target.closest('[role="option"]') || // Select item
        target.closest("[data-radix-select-content]") || // Radix Select content
        target.closest("[data-radix-select-item]") || // Radix Select item
        target.closest("[data-radix-select-trigger]") || // Radix Select trigger
        target.closest("[data-radix-popper-content-wrapper]") // Radix Popper wrapper
      ) {
        return;
      }

      handleSave();
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [textValue, fontSize, fontFamily, color, isSelectOpen, handleSave]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === "Escape") {
      e.preventDefault();
      onCancel();
    }
  };

  // Color options
  const colorOptions = [
    { name: "Black", value: "#000000" },
    { name: "White", value: "#ffffff" },
    { name: "Gray", value: "#6b7280" },
    { name: "Red", value: "#ef4444" },
    { name: "Blue", value: "#3b82f6" },
    { name: "Green", value: "#22c55e" },
    { name: "Yellow", value: "#eab308" },
    { name: "Purple", value: "#a855f7" },
    { name: "Orange", value: "#f97316" },
  ];

  return (
    <div
      ref={containerRef}
      className="absolute z-50 bg-background border rounded-lg shadow-lg p-3 min-w-80"
      style={{
        left: Math.min(screenPosition.x, window.innerWidth - 320),
        top: Math.min(screenPosition.y, window.innerHeight - 200),
      }}
    >
      <div className="space-y-3">
        {/* Text Input */}
        <div>
          <Label htmlFor="text-input" className="text-xs font-medium">
            Text
          </Label>
          <textarea
            ref={textareaRef}
            id="text-input"
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full mt-1 px-2 py-1 text-sm border rounded resize-none"
            rows={3}
            placeholder="Enter text..."
          />
        </div>

        {/* Font Controls */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="font-size" className="text-xs font-medium">
              Size
            </Label>
            <Select
              value={fontSize.toString()}
              onValueChange={(value) => {
                setFontSize(Number(value));
                setIsSelectOpen(false);
              }}
              onOpenChange={setIsSelectOpen}
            >
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FONT_SIZES.map((size) => (
                  <SelectItem key={size} value={size.toString()}>
                    {size}px
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="font-family" className="text-xs font-medium">
              Font
            </Label>
            <Select
              value={fontFamily}
              onValueChange={(value) => {
                setFontFamily(value);
                setIsSelectOpen(false);
              }}
              onOpenChange={setIsSelectOpen}
            >
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FONT_FAMILIES.map((font) => (
                  <SelectItem key={font} value={font}>
                    {font}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Color Picker */}
        <div>
          <Label className="text-xs font-medium">Color</Label>
          <div className="flex gap-1 mt-1">
            {colorOptions.map((colorOption) => (
              <button
                key={colorOption.value}
                onClick={() => setColor(colorOption.value)}
                className={cn(
                  "w-6 h-6 rounded border-2 transition-all duration-200",
                  color === colorOption.value
                    ? "border-primary scale-110"
                    : "border-border hover:border-primary/50",
                )}
                title={colorOption.name}
              >
                <div
                  className="w-full h-full rounded-sm"
                  style={{
                    backgroundColor: colorOption.value,
                    border:
                      colorOption.value === "#ffffff"
                        ? "1px solid #e5e7eb"
                        : "none",
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button size="sm" onClick={handleSave} className="flex-1">
            Save
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={onCancel}
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};
