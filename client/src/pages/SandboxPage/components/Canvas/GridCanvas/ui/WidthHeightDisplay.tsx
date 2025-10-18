import { Button } from "@/components/ui/button";
import { BookOpen, Loader2, Save } from "lucide-react";
import { Link } from "react-router";

export const WidthHeightDisplay = ({
  width,
  height,
  handleSaveFloorPlanData,
  isSaving = false,
}: {
  width: number;
  height: number;
  handleSaveFloorPlanData: () => void;
  isSaving?: boolean;
}) => {
  return (
    <div className="absolute bottom-2 left-2 z-10 flex flex-col items-start gap-2 min-w-0">
      <Button
        variant="default"
        onClick={handleSaveFloorPlanData}
        disabled={isSaving}
        className="h-8 w-full px-3 rounded-lg bg-primary/80 hover:bg-primary/90 disabled:bg-primary/60 backdrop-blur-sm border-0 text-primary-foreground hover:text-primary-foreground disabled:text-primary-foreground/70 pointer-events-auto text-xs justify-center"
      >
        {isSaving ? (
          <Loader2 className="h-3 w-3 animate-spin" />
        ) : (
          <Save className="h-3 w-3" />
        )}
        {isSaving ? "Saving..." : "Save Project"}
      </Button>
      <Button
        asChild
        variant="secondary"
        className="h-8 w-full px-3 rounded-lg bg-secondary/80 hover:bg-secondary/90 backdrop-blur-sm border-0 text-secondary-foreground hover:text-secondary-foreground pointer-events-auto text-xs justify-start"
        title="Open Help and Documentation"
      >
        <Link
          to="/documentation"
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={0}
        >
          <BookOpen className="h-3 w-3" />
          Help and Documentation
        </Link>
      </Button>
      <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-black/20 dark:bg-white/10 backdrop-blur-sm text-xs text-white dark:text-gray-200 pointer-events-none w-full justify-center">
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
