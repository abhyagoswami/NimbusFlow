export const WidthHeightDisplay = ({
  width,
  height,
}: {
  width: number;
  height: number;
}) => {
  return (
    <div className="absolute bottom-2 left-2 z-10 pointer-events-none">
      <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-black/20 dark:bg-white/10 backdrop-blur-sm text-xs text-white dark:text-gray-200">
        <div className="flex items-center gap-1">
          <span className="text-white/70 dark:text-gray-300">W:</span>
          <span className="tabular-nums font-medium">{width} units</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-white/70 dark:text-gray-300">H:</span>
          <span className="tabular-nums font-medium">{height} units</span>
        </div>
      </div>
    </div>
  );
};
