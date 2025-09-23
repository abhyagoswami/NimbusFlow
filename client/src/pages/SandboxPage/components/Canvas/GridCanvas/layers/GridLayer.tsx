import { InfiniteGrid } from "../grid/InfiniteGrid";

interface GridLayerProps {
  stageWidth: number;
  stageHeight: number;
  stageScale: number;
  stageX: number;
  stageY: number;
  gridSize: number;
  theme: "light" | "dark";
  showAxisLines: boolean;
  showGridLines: boolean;
}

export const GridLayer: React.FC<GridLayerProps> = ({
  stageWidth,
  stageHeight,
  stageScale,
  stageX,
  stageY,
  gridSize,
  theme,
  showAxisLines,
  showGridLines,
}) => {
  return (
    <InfiniteGrid
      stageWidth={stageWidth}
      stageHeight={stageHeight}
      stageScale={stageScale}
      stageX={stageX}
      stageY={stageY}
      gridSize={gridSize}
      theme={theme}
      showAxisLines={showAxisLines}
      showGridLines={showGridLines}
    />
  );
};
