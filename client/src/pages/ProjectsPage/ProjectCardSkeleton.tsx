import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { Skeleton } from "@/components/ui/skeleton";

export const ProjectCardSkeleton = () => {
  return (
    <CardContainer>
      <CardBody className="bg-card relative group/card dark:hover:shadow-2xl dark:hover:shadow-pink-500/[0.1] dark:border-white/[0.2] h-auto rounded-xl p-6 border shadow-sm outline-ring space-y-4 w-full">
        {/* Header: Title and Status Badge */}
        <div className="flex justify-between items-center">
          <CardItem translateZ="50" className="flex-1">
            <Skeleton className="h-8 w-40" />
          </CardItem>
          <CardItem translateZ="50" className="ml-4">
            <Skeleton className="h-6 w-20 rounded-full" />
          </CardItem>
        </div>

        {/* Description */}
        <CardItem translateZ="60" className="text-start">
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </CardItem>

        {/* Image */}
        <CardItem translateZ="75" className="w-full">
          <Skeleton className="w-full h-48 rounded-xl" />
        </CardItem>

        {/* Progress Bar */}
        <CardItem className="w-full" translateZ="60">
          <div className="space-y-2">
            <Skeleton className="h-3 w-full rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
        </CardItem>

        {/* Footer: Members and Updated Date */}
        <div className="flex justify-between items-center">
          <CardItem translateZ={20} translateX={-10} as="div">
            <Skeleton className="h-4 w-20" />
          </CardItem>
          <CardItem translateZ={20} translateX={10} as="div">
            <Skeleton className="h-4 w-32" />
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
  );
};
