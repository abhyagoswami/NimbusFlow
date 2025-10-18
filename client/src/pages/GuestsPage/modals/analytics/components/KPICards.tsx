import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, Clock } from "lucide-react";
import type { AnalyticsData } from "../types";

type KPICardsProps = {
  analytics: AnalyticsData;
};

export const KPICards = ({ analytics }: KPICardsProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-in fade-in-0 duration-500 delay-300">
      <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
        <CardContent className="p-6 relative">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">
                {analytics.totalGuests}
              </p>
              <p className="text-sm text-muted-foreground font-medium">
                Total Guests
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent" />
        <CardContent className="p-6 relative">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-violet-500/10">
              <Users className="h-6 w-6 text-violet-500" />
            </div>
            <div>
              <p className="text-3xl font-bold text-violet-500">
                {analytics.totalGuestCount}
              </p>
              <p className="text-sm text-muted-foreground font-medium">
                Total Attendees
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent" />
        <CardContent className="p-6 relative">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-amber-500/10">
              <Award className="h-6 w-6 text-amber-500" />
            </div>
            <div>
              <p className="text-3xl font-bold text-amber-500">
                {analytics.acceptanceRate}%
              </p>
              <p className="text-sm text-muted-foreground font-medium">
                Acceptance Rate
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent" />
        <CardContent className="p-6 relative">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-emerald-500/10">
              <Clock className="h-6 w-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-3xl font-bold text-emerald-500">
                {analytics.recentGuests}
              </p>
              <p className="text-sm text-muted-foreground font-medium">
                Recent Additions
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
