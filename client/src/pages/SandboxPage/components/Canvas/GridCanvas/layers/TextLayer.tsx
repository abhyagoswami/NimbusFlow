import React, { useRef, useEffect } from "react";
import { Layer, Text as KonvaText, Transformer } from "react-konva";
import type { Text } from "@/types/Konva";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type Konva from "konva";

interface TextLayerProps {
  texts: Text[];
  selectedTextId?: string | null;
  tool: Tool;
  theme: "light" | "dark";
  onTextSelect?: (textId: string) => void;
  onTextTransform?: (textId: string, updates: Partial<Text>) => void;
  onTextDoubleClick?: (textId: string) => void;
  onTextDelete?: (textId: string) => void;
}

export const TextLayer: React.FC<TextLayerProps> = ({
  texts,
  selectedTextId,
  tool,
  theme,
  onTextSelect,
  onTextTransform,
  onTextDoubleClick,
  onTextDelete,
}) => {
  const trRef = useRef<Konva.Transformer>(null);
  const selectedTextRef = useRef<Konva.Text>(null);

  // Update transformer when selection changes
  useEffect(() => {
    if (!trRef.current) return;

    if (selectedTextId && selectedTextRef.current && tool === "select") {
      trRef.current.nodes([selectedTextRef.current]);
      trRef.current.getLayer()?.batchDraw();
    } else {
      trRef.current.nodes([]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [selectedTextId, tool]);

  const handleTextClick = (textId: string) => {
    if (tool === "select" && onTextSelect) {
      onTextSelect(textId);
    } else if (tool === "erase" && onTextDelete) {
      onTextDelete(textId);
    }
  };

  const handleTextDoubleClick = (textId: string) => {
    if (tool === "select" && onTextDoubleClick) {
      onTextDoubleClick(textId);
    }
  };

  const handleTransformEnd = (textId: string, node: Konva.Text) => {
    if (!onTextTransform) return;

    const scaleX = node.scaleX();
    const scaleY = node.scaleY();

    // Reset scale and apply it to width/height only (not fontSize)
    node.scaleX(1);
    node.scaleY(1);

    const updates: Partial<Text> = {
      x: node.x(),
      y: node.y(),
      rotation: node.rotation(),
      // Transform changes the container size, not the text size
      width: Math.max(50, node.width() * scaleX),
      height: Math.max(20, node.height() * scaleY),
      // Keep fontSize unchanged - only container size changes
    };

    onTextTransform(textId, updates);
  };

  return (
    <Layer>
      {texts.map((text) => {
        const isSelected = selectedTextId === text.id;
        const defaultFill = theme === "dark" ? "#ffffff" : "#000000";

        return (
          <KonvaText
            key={text.id}
            ref={isSelected ? selectedTextRef : undefined}
            x={text.x}
            y={text.y}
            text={text.text}
            fontSize={text.fontSize || 16}
            fontFamily={text.fontFamily || "Arial"}
            fill={text.fill || defaultFill}
            rotation={text.rotation || 0}
            width={text.width || 200}
            height={text.height || undefined}
            wrap="word"
            ellipsis={false}
            listening={tool !== "wall"}
            draggable={tool === "select" && isSelected}
            onClick={() => handleTextClick(text.id)}
            onTap={() => handleTextClick(text.id)}
            onDblClick={() => handleTextDoubleClick(text.id)}
            onDblTap={() => handleTextDoubleClick(text.id)}
            onDragEnd={(e) => {
              if (onTextTransform) {
                onTextTransform(text.id, {
                  x: e.target.x(),
                  y: e.target.y(),
                });
              }
            }}
            onTransformEnd={() =>
              handleTransformEnd(text.id, selectedTextRef.current!)
            }
            stroke={tool === "erase" ? "#ff4444" : undefined}
            strokeWidth={tool === "erase" ? 2 : 0}
            name={tool === "erase" ? "canvas-erasable-object" : undefined}
            // Visual feedback for selection - red background for better visibility
            backgroundColor={
              isSelected && tool === "select"
                ? "rgba(239, 68, 68, 0.3)"
                : undefined
            }
            padding={isSelected && tool === "select" ? 4 : 0}
          />
        );
      })}

      {/* Transformer for selected text */}
      {tool === "select" && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            // Limit resize
            if (newBox.width < 5 || newBox.height < 5) {
              return oldBox;
            }
            return newBox;
          }}
          enabledAnchors={[
            "top-left",
            "top-right",
            "bottom-left",
            "bottom-right",
            "middle-left",
            "middle-right",
            "top-center",
            "bottom-center",
            "middle-left",
            "middle-right",
          ]}
          rotateEnabled={true}
          borderStroke="#3b82f6"
          borderStrokeWidth={2}
          anchorFill="#3b82f6"
          anchorStroke="#ffffff"
          anchorStrokeWidth={1}
          anchorSize={8}
        />
      )}
    </Layer>
  );
};
