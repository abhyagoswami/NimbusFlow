import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AnalyticsModal } from "@/pages/GuestsPage/modals/AnalyticsModal";

type AnalyticsDialogueProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export const AnalyticsDialogue = ({
  isOpen,
  onOpenChange,
}: AnalyticsDialogueProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent
        className="!max-w-none !w-[60vw] max-h-[95vh] overflow-hidden p-0 gap-0 m-1"
        style={{ width: "60vw", maxWidth: "none" }}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Guest Analytics Dashboard</DialogTitle>
          <DialogDescription>
            Comprehensive analytics and insights about your guest list
          </DialogDescription>
        </DialogHeader>
        <div className="overflow-y-auto max-h-[95vh] scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
          <AnalyticsModal />
        </div>
      </DialogContent>
    </Dialog>
  );
};
