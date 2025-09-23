import React, { useRef, useEffect } from "react";
import { Layer, Image as KonvaImage, Transformer } from "react-konva";
import type Konva from "konva";

interface FloorplanTransform {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
  width: number;
  height: number;
}

interface FloorplanLayerProps {
  image: HTMLImageElement | null;
  show: boolean;
  selected: boolean;
  transform: FloorplanTransform;
  tool: string;
  onTransform: (transform: Partial<FloorplanTransform>) => void;
  onSelect: (selected: boolean) => void;
}

export const FloorplanLayer: React.FC<FloorplanLayerProps> = ({
  image,
  show,
  selected,
  transform,
  tool,
  onTransform,
  onSelect,
}) => {
  const imageRef = useRef<Konva.Image>(null);
  const transformerRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    if (selected && transformerRef.current && imageRef.current) {
      transformerRef.current.nodes([imageRef.current]);
      transformerRef.current.getLayer()?.batchDraw();
    } else if (transformerRef.current) {
      transformerRef.current.nodes([]);
    }
  }, [selected]);

  if (!image || !show) return null;

  const handleImageClick = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (tool === "image") {
      e.cancelBubble = true;
      onSelect(!selected);
    }
    // For other tools, don't prevent event bubbling so table placement works
  };

  const handleTransformEnd = () => {
    const node = imageRef.current;
    if (!node) return;

    const scaleX = node.scaleX();
    const scaleY = node.scaleY();

    // Reset scale and apply to width/height instead for better performance
    node.scaleX(1);
    node.scaleY(1);

    onTransform({
      x: node.x(),
      y: node.y(),
      width: Math.max(5, node.width() * scaleX),
      height: Math.max(5, node.height() * scaleY),
      rotation: node.rotation(),
    });
  };

  const handleDragEnd = () => {
    const node = imageRef.current;
    if (!node) return;

    onTransform({
      x: node.x(),
      y: node.y(),
    });
  };

  return (
    <Layer listening={tool === "image"}>
      <KonvaImage
        ref={imageRef}
        image={image}
        x={transform.x}
        y={transform.y}
        width={transform.width}
        height={transform.height}
        scaleX={transform.scaleX}
        scaleY={transform.scaleY}
        rotation={transform.rotation}
        opacity={0.9}
        draggable={tool === "image"}
        listening={tool === "image"}
        onClick={tool === "image" ? handleImageClick : undefined}
        onTap={tool === "image" ? handleImageClick : undefined}
        onDragEnd={handleDragEnd}
        onTransformEnd={handleTransformEnd}
      />
      {selected && tool === "image" && (
        <Transformer
          ref={transformerRef}
          boundBoxFunc={(oldBox, newBox) => {
            // Limit resize
            if (newBox.width < 5 || newBox.height < 5) {
              return oldBox;
            }
            return newBox;
          }}
          keepRatio={false}
          enabledAnchors={[
            "top-left",
            "top-center",
            "top-right",
            "middle-right",
            "bottom-right",
            "bottom-center",
            "bottom-left",
            "middle-left",
          ]}
        />
      )}
    </Layer>
  );
};
