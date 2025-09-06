import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import * as Typography from "@/components/ui/typography";

export const NimbusFlowBadge = () => (
  <Badge variant="outline" className="shadow-md">
    <Avatar>
      <AvatarImage src="/nimbusflow-icon.png" alt="User Avatar" />
      <AvatarFallback>NF</AvatarFallback>
    </Avatar>
    <Typography.Small>NimbusFlow - [V1.0]</Typography.Small>
  </Badge>
);
