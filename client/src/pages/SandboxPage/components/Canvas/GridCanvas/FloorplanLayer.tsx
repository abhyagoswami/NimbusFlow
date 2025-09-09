import { Layer, Image as KonvaImage } from "react-konva";

interface FloorplanLayerProps {
  image: HTMLImageElement | null;
  show: boolean;
  worldWidth: number;
  worldHeight: number;
}

export const FloorplanLayer: React.FC<FloorplanLayerProps> = ({
  image,
  show,
  worldWidth,
  worldHeight,
}) => {
  if (!image || !show) return null;

  return (
    <Layer listening={false}>
      <KonvaImage
        image={image}
        x={0}
        y={0}
        width={worldWidth}
        height={worldHeight}
        opacity={0.9}
      />
    </Layer>
  );
};
