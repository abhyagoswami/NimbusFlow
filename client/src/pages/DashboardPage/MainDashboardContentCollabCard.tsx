import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Card, CardContent } from "@/components/ui/card";
import * as Typography from "@/components/ui/typography";
import staticPeople from "./data/people.json";

export const MainDashBoardContentCollabCard = () => {
  return (
    <Card className="border text-start bg-accent text-accent-foreground">
      <CardContent className="flex flex-row justify-between items-center">
        <div className="flex flex-col gap-0">
          <Typography.H1 className="text-lg lg:text-xl">
            Collaborate
          </Typography.H1>
          <Typography.Muted className="text-[8px] sm:text-[12px]">
            You are currently collaborating with...
          </Typography.Muted>
        </div>
        <div className="flex items-center">
          <AnimatedTooltip items={staticPeople} size={10} />
        </div>
      </CardContent>
    </Card>
  );
};
