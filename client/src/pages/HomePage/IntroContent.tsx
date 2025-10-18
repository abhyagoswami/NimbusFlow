import { Button } from "@/components/ui/button";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import * as Typography from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router";

const ALTERNATIVE_WORDS = [
  "perfected",
  "simplified",
  "reimagined",
  "revolutionized",
  "elevated",
];
export const IntroContent = ({ className }: { className?: string }) => {
  const navigate = useNavigate();
  return (
    <div className={cn("gap-2 xl:gap-6", className)}>
      <div className="text-center md:text-start">
        <Typography.H1>
          Plan. Manage. Execute. <br /> Events{" "}
          <ContainerTextFlip words={ALTERNATIVE_WORDS} interval={5000} />
        </Typography.H1>
      </div>
      <div className="space-y-4 w-full md:w-[45%]">
        <Typography.P className="text-center md:text-start text-muted-foreground/90 text-lg leading-relaxed">
          From guest invitations to seat assignments, manage every aspect of
          your events. Track RSVPs and requirements while guests access their
          seating in real-time.
        </Typography.P>
        <div className="flex gap-4 w-full md:flex-row">
          <Button
            variant="secondary"
            className="flex-1 md:flex-0 shadow-lg shadow-secondary/30 hover:shadow-lg hover:shadow-secondary/50 transition-shadow duration-300"
            onClick={() => navigate("/live")}
          >
            Attendee Check-in
          </Button>
          <Button
            className="flex-1 md:flex-0 shadow-lg shadow-primary/30 hover:shadow-lg hover:shadow-primary/50 transition-shadow duration-300"
            onClick={() => navigate("/signin")}
          >
            Start Managing
          </Button>
        </div>
      </div>
    </div>
  );
};
