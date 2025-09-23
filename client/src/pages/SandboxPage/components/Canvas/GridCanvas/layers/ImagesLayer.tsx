import React, { useRef, useEffect } from "react";
import { Layer, Image as KonvaImage, Transformer, Circle } from "react-konva";
import type Konva from "konva";
import type { CanvasImage, ImageTransform } from "../hooks/useImages";

interface ImagesLayerProps {
  images: CanvasImage[];
  show: boolean;
  selectedImageId: string | null;
  tool: string;
  onTransform: (imageId: string, transform: Partial<ImageTransform>) => void;
  onSelect: (imageId: string | null) => void;
  onDelete?: (imageId: string) => void;
  onRealTimeTransform?: (
    imageId: string,
    transform: Partial<ImageTransform>,
  ) => void;
}

export const ImagesLayer: React.FC<ImagesLayerProps> = ({
  images,
  show,
  selectedImageId,
  tool,
  onTransform,
  onSelect,
  onDelete,
  onRealTimeTransform,
}) => {
  const transformerRef = useRef<Konva.Transformer>(null);
  const imageRefs = useRef<Map<string, Konva.Image>>(new Map());

  useEffect(() => {
    if (selectedImageId && transformerRef.current) {
      const selectedImageNode = imageRefs.current.get(selectedImageId);
      if (selectedImageNode) {
        transformerRef.current.nodes([selectedImageNode]);
        transformerRef.current.getLayer()?.batchDraw();
      }
    } else if (transformerRef.current) {
      transformerRef.current.nodes([]);
    }
  }, [selectedImageId]);

  if (!show) return null;

  const handleImageClick =
    (imageId: string) => (e: Konva.KonvaEventObject<MouseEvent>) => {
      if (tool === "image") {
        e.cancelBubble = true;
        onSelect(selectedImageId === imageId ? null : imageId);
      } else if (tool === "erase") {
        e.cancelBubble = true;
        onDelete?.(imageId);
      }
      // For other tools, don't prevent event bubbling so table placement works
    };

  const handleTransformEnd = (imageId: string) => () => {
    const node = imageRefs.current.get(imageId);
    if (!node) return;

    const scaleX = node.scaleX();
    const scaleY = node.scaleY();

    // Calculate final center position
    const width = node.width() * scaleX;
    const height = node.height() * scaleY;
    const offsetX = node.offsetX();
    const offsetY = node.offsetY();

    let centerX, centerY;
    if (offsetX !== 0 || offsetY !== 0) {
      centerX = node.x();
      centerY = node.y();
    } else {
      const halfWidth = width / 2;
      const halfHeight = height / 2;
      const radians = (node.rotation() * Math.PI) / 180;
      const cos = Math.cos(radians);
      const sin = Math.sin(radians);
      centerX = node.x() + halfWidth * cos - halfHeight * sin;
      centerY = node.y() + halfWidth * sin + halfHeight * cos;
    }

    // Reset scale and apply to width/height instead for better performance
    node.scaleX(1);
    node.scaleY(1);

    onTransform(imageId, {
      x: node.x(),
      y: node.y(),
      width: Math.max(5, width),
      height: Math.max(5, height),
      rotation: node.rotation(),
      centerX, // Include final center position
      centerY,
    });
  };

  const handleDragMove = (imageId: string) => () => {
    const node = imageRefs.current.get(imageId);
    if (!node) return;

    // Calculate actual center position for real-time updates
    const width = node.width() * node.scaleX();
    const height = node.height() * node.scaleY();
    const offsetX = node.offsetX();
    const offsetY = node.offsetY();

    let centerX, centerY;
    if (offsetX !== 0 || offsetY !== 0) {
      centerX = node.x();
      centerY = node.y();
    } else {
      const halfWidth = width / 2;
      const halfHeight = height / 2;
      const radians = (node.rotation() * Math.PI) / 180;
      const cos = Math.cos(radians);
      const sin = Math.sin(radians);
      centerX = node.x() + halfWidth * cos - halfHeight * sin;
      centerY = node.y() + halfWidth * sin + halfHeight * cos;
    }

    // Call real-time transform callback during drag
    onRealTimeTransform?.(imageId, {
      x: node.x(),
      y: node.y(),
      centerX, // Add actual center position
      centerY,
    });
  };

  const handleDragEnd = (imageId: string) => () => {
    const node = imageRefs.current.get(imageId);
    if (!node) return;

    // Calculate final center position after drag
    const width = node.width() * node.scaleX();
    const height = node.height() * node.scaleY();
    const offsetX = node.offsetX();
    const offsetY = node.offsetY();

    let centerX, centerY;
    if (offsetX !== 0 || offsetY !== 0) {
      centerX = node.x();
      centerY = node.y();
    } else {
      const halfWidth = width / 2;
      const halfHeight = height / 2;
      const radians = (node.rotation() * Math.PI) / 180;
      const cos = Math.cos(radians);
      const sin = Math.sin(radians);
      centerX = node.x() + halfWidth * cos - halfHeight * sin;
      centerY = node.y() + halfWidth * sin + halfHeight * cos;
    }

    onTransform(imageId, {
      x: node.x(),
      y: node.y(),
      centerX, // Include final center position
      centerY,
    });
  };

  const handleTransform = (imageId: string) => () => {
    const node = imageRefs.current.get(imageId);
    if (!node) return;

    const scaleX = node.scaleX();
    const scaleY = node.scaleY();

    // Calculate actual center position for real-time updates
    const width = node.width() * scaleX;
    const height = node.height() * scaleY;
    const offsetX = node.offsetX();
    const offsetY = node.offsetY();

    let centerX, centerY;
    if (offsetX !== 0 || offsetY !== 0) {
      centerX = node.x();
      centerY = node.y();
    } else {
      const halfWidth = width / 2;
      const halfHeight = height / 2;
      const radians = (node.rotation() * Math.PI) / 180;
      const cos = Math.cos(radians);
      const sin = Math.sin(radians);
      centerX = node.x() + halfWidth * cos - halfHeight * sin;
      centerY = node.y() + halfWidth * sin + halfHeight * cos;
    }

    // Call real-time transform callback during transform
    onRealTimeTransform?.(imageId, {
      x: node.x(),
      y: node.y(),
      width: Math.max(5, width),
      height: Math.max(5, height),
      rotation: node.rotation(),
      scaleX: 1, // We apply scale to width/height
      scaleY: 1,
      centerX, // Add actual center position
      centerY,
    });
  };

  return (
    <Layer listening={tool === "image" || tool === "erase"}>
      {images.map((canvasImage) => (
        <KonvaImage
          key={canvasImage.id}
          ref={(node) => {
            if (node) {
              imageRefs.current.set(canvasImage.id, node);
            } else {
              imageRefs.current.delete(canvasImage.id);
            }
          }}
          image={canvasImage.image}
          x={canvasImage.transform.x}
          y={canvasImage.transform.y}
          width={canvasImage.transform.width}
          height={canvasImage.transform.height}
          scaleX={canvasImage.transform.scaleX}
          scaleY={canvasImage.transform.scaleY}
          rotation={canvasImage.transform.rotation}
          opacity={0.9}
          draggable={tool === "image"}
          listening={tool === "image" || tool === "erase"}
          onClick={handleImageClick(canvasImage.id)}
          onTap={handleImageClick(canvasImage.id)}
          onDragMove={handleDragMove(canvasImage.id)}
          onDragEnd={handleDragEnd(canvasImage.id)}
          onTransform={handleTransform(canvasImage.id)}
          onTransformEnd={handleTransformEnd(canvasImage.id)}
        />
      ))}
      {selectedImageId && tool === "image" && (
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
          onTransform={() => {
            if (selectedImageId) {
              handleTransform(selectedImageId)();
            }
          }}
        />
      )}

      {/* Green dot indicator at center of selected image */}
      {selectedImageId &&
        tool === "image" &&
        (() => {
          const selectedImageNode = imageRefs.current.get(selectedImageId);
          if (!selectedImageNode) return null;

          // For rotated images, we need to calculate the center considering rotation
          // Konva rotates around the top-left corner, but Transformer sets offsetX/offsetY
          // to make it rotate around the center
          const width = selectedImageNode.width() * selectedImageNode.scaleX();
          const height =
            selectedImageNode.height() * selectedImageNode.scaleY();
          const rotation = selectedImageNode.rotation();

          // Get the offset values set by the Transformer
          const offsetX = selectedImageNode.offsetX();
          const offsetY = selectedImageNode.offsetY();

          // If the Transformer has set offsets (which it does for rotation),
          // the center is simply at the node's x,y position
          let centerX, centerY;

          if (offsetX !== 0 || offsetY !== 0) {
            // Transformer is active - center is at node position
            centerX = selectedImageNode.x();
            centerY = selectedImageNode.y();
          } else {
            // No transformer offsets - calculate center manually
            // For rotation, we need to find where the geometric center ends up
            const halfWidth = width / 2;
            const halfHeight = height / 2;

            // Convert rotation to radians
            const radians = (rotation * Math.PI) / 180;

            // Calculate rotated center position
            const cos = Math.cos(radians);
            const sin = Math.sin(radians);

            // Rotate the center point around the top-left corner
            centerX =
              selectedImageNode.x() + halfWidth * cos - halfHeight * sin;
            centerY =
              selectedImageNode.y() + halfWidth * sin + halfHeight * cos;
          }

          return (
            <Circle
              x={centerX}
              y={centerY}
              radius={4}
              fill="#10b981" // Green-500
              stroke="#065f46" // Green-800 for contrast
              strokeWidth={1}
              listening={false} // Don't interfere with interactions
            />
          );
        })()}
    </Layer>
  );
};
