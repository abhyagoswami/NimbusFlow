import { CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Typography from "@/components/ui/typography";
import type { Guest } from "@/types/Guest";
import type { Project } from "@/types/Project";

type InviteHeaderProps = {
  guest: Guest;
  project: Project;
};

export const InviteHeader = ({ guest, project }: InviteHeaderProps) => {
  return (
    <CardHeader className="text-center">
      <CardTitle className="text-2xl lg:text-3xl">You're Invited!</CardTitle>
      <CardDescription>
        Please review your invitation details below
      </CardDescription>
      <Typography.Lead>
        Dear {guest?.name}, you have formally been invited to {project?.title}
      </Typography.Lead>
    </CardHeader>
  );
};
