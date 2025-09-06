import React from "react";
import { Line, Rect, Group } from "react-konva";

type Props = {
  widthMeters: number;
  heightMeters: number;
  pixelsPerMeter: number;
  color?: string;
  opacity?: number;
  thicknessPx?: number;
  showBorder?: boolean;
  borderColor?: string;
  borderWidthPx?: number;
};

const GridLines: React.FC<Props> = ({
  widthMeters,
  heightMeters,
  pixelsPerMeter,
  color = "#4b5563",
  opacity = 0.25,
  thicknessPx = 1,
  showBorder = true,
  borderColor = "#64748b",
  borderWidthPx = 2,
}) => {
  const widthPx = widthMeters * pixelsPerMeter;
  const heightPx = heightMeters * pixelsPerMeter;

  const vLines = [];
  const hLines = [];

  const vCount = Math.floor(widthMeters); // integer metres
  const hCount = Math.floor(heightMeters);

  for (let m = 0; m <= vCount; m++) {
    const x = Math.round(m * pixelsPerMeter) + 0.5;
    vLines.push(
      <Line
        key={`v-${m}`}
        points={[x, 0, x, heightPx]}
        stroke={color}
        opacity={opacity}
        strokeWidth={thicknessPx}
        listening={false}
      />,
    );
  }

  if (widthMeters % 1 !== 0) {
    const x = Math.round(widthPx) + 0.5;
    vLines.push(
      <Line
        key={`v-end`}
        points={[x, 0, x, heightPx]}
        stroke={color}
        opacity={opacity}
        strokeWidth={thicknessPx}
        listening={false}
      />,
    );
  }

  for (let m = 0; m <= hCount; m++) {
    const y = Math.round(m * pixelsPerMeter) + 0.5;
    hLines.push(
      <Line
        key={`h-${m}`}
        points={[0, y, widthPx, y]}
        stroke={color}
        opacity={opacity}
        strokeWidth={thicknessPx}
        listening={false}
      />,
    );
  }
  if (heightMeters % 1 !== 0) {
    const y = Math.round(heightPx) + 0.5;
    hLines.push(
      <Line
        key={`h-end`}
        points={[0, y, widthPx, y]}
        stroke={color}
        opacity={opacity}
        strokeWidth={thicknessPx}
        listening={false}
      />,
    );
  }

  return (
    <Group listening={false}>
      {showBorder && (
        <Rect
          x={0}
          y={0}
          width={widthPx}
          height={heightPx}
          stroke={borderColor}
          strokeWidth={borderWidthPx}
          listening={false}
        />
      )}
      {vLines}
      {hLines}
    </Group>
  );
};

export default GridLines;
