import { Button } from "@/components/ui/button";
import Typography from "@/components/ui/typography";
import { CheckCircle, XCircle } from "lucide-react";

type ResponseButtonsProps = {
  response: "accepted" | "declined" | null;
  onResponseChange: (newResponse: "accepted" | "declined") => void;
  isLoading?: boolean;
};

export const ResponseButtons = ({
  response,
  onResponseChange,
  isLoading = false,
}: ResponseButtonsProps) => {
  return (
    <div className="space-y-4">
      <Typography.P className="text-muted-foreground">
        Will you be attending this event?
      </Typography.P>
      <div className="flex gap-4 justify-center">
        <Button
          onClick={() => onResponseChange("accepted")}
          className="flex items-center gap-2"
          size="lg"
          variant={response === "accepted" ? "default" : "outline"}
          disabled={isLoading}
        >
          <CheckCircle className="h-4 w-4" />
          Accept
        </Button>
        <Button
          onClick={() => onResponseChange("declined")}
          variant={response === "declined" ? "destructive" : "outline"}
          className="flex items-center gap-2"
          size="lg"
          disabled={isLoading}
        >
          <XCircle className="h-4 w-4" />
          Decline
        </Button>
      </div>
    </div>
  );
};
