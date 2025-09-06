import { cn } from "@/lib/utils";
import * as Typography from "@/components/ui/typography";
import { FolderPlus, Users, Zap } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";

type Feature = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

const features = [
  {
    title: "Easily create and edit floorplans",
    description:
      "Quickly design and modify floorplans with our intuitive tools.",
    icon: <FolderPlus className="w-5 h-5" />,
  },
  {
    title: "Manage your guest information",
    description:
      "Keep track of your guests' details and export them effortlessly.",
    icon: <Users className="w-5 h-5" />,
  },
  {
    title: "Real-time event updates",
    description:
      "Live venue details, seating info, and dietary requirements for guests and vendors.",
    icon: <Zap className="w-5 h-5" />,
  },
];

const FeatureCard = ({ feature }: { feature: Feature }) => {
  return (
    <div className="flex gap-4 flex-1 items-center">
      <div className="bg-accent flex items-center justify-center rounded-full w-12 h-12 flex-shrink-0">
        {feature.icon}
      </div>
      <div className="text-start space-y-2">
        <Typography.Medium className="font-bold">
          {feature.title}
        </Typography.Medium>
        <Typography.Muted className="text-xs">
          {feature.description}
        </Typography.Muted>
      </div>
    </div>
  );
};

export const FeatureContent = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row gap-4 py-6 px-4 rounded-lg border bg-card shadow-md relative",
        className,
      )}
    >
      <GlowingEffect
        spread={40}
        glow={true}
        disabled={false}
        proximity={58}
        inactiveZone={0.1}
      />
      {features.map((feature, index) => (
        <FeatureCard key={index} feature={feature} />
      ))}
    </div>
  );
};
