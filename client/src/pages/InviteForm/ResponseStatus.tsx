import Typography from "@/components/ui/typography";
import { CheckCircle, XCircle } from "lucide-react";
import type { Project } from "@/types/Project";

type ResponseStatusProps = {
  response: "accepted" | "declined";
  project: Project;
};

export const ResponseStatus = ({ response, project }: ResponseStatusProps) => {
  if (response === "accepted") {
    return (
      <div className="space-y-4 p-4 bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-200 dark:border-green-800">
        <div className="flex items-center justify-center gap-2 text-green-700 dark:text-green-400">
          <CheckCircle className="h-5 w-5" />
          <Typography.H4>You have accepted!</Typography.H4>
        </div>
        <Typography.P className="text-green-600 dark:text-green-300 text-center">
          Thank you for accepting the invitation. Please complete your details
          below.
        </Typography.P>
      </div>
    );
  }

  if (response === "declined") {
    return (
      <div className="space-y-4 p-4 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-200 dark:border-red-800">
        <div className="flex items-center justify-center gap-2 text-red-700 dark:text-red-400">
          <XCircle className="h-5 w-5" />
          <Typography.H4>You have declined</Typography.H4>
        </div>
        <Typography.P className="text-red-600 dark:text-red-300">
          We're sorry you won't be able to join us for {project?.title}. Thank
          you for letting us know.
        </Typography.P>
      </div>
    );
  }

  return null;
};
