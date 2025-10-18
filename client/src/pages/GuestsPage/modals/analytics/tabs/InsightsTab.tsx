import { TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Mail, MapPin, Users, Award, Star } from "lucide-react";
import type { AnalyticsData } from "../types";

type InsightsTabProps = {
  analytics: AnalyticsData;
};

export const InsightsTab = ({ analytics }: InsightsTabProps) => {
  return (
    <TabsContent value="insights" className="space-y-6 mt-6">
      <div className="space-y-6">
        {/* Key Insights Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/20 to-transparent rounded-full -translate-y-12 translate-x-12" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Event Capacity Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-lg">
                <p className="text-3xl font-bold text-primary">
                  {analytics.avgGuestCount.toFixed(1)}
                </p>
                <p className="text-sm text-muted-foreground">
                  Average guests per invitation
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                Based on current confirmations, expect approximately{" "}
                <span className="font-bold text-foreground">
                  {analytics.totalGuestCount}
                </span>{" "}
                total attendees.
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-secondary/20 to-transparent rounded-full -translate-y-12 -translate-x-12" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-secondary" />
                Guest Management Health
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-lg">
                  <p className="text-lg font-bold text-emerald-500">
                    {analytics.withEmails}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Complete Profiles
                  </p>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-amber-500/10 to-transparent rounded-lg">
                  <p className="text-lg font-bold text-amber-500">
                    {analytics.assignedTables}
                  </p>
                  <p className="text-xs text-muted-foreground">Seated Guests</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Your guest management is{" "}
                {analytics.emailCompletionRate > 80
                  ? "excellent"
                  : analytics.emailCompletionRate > 60
                    ? "good"
                    : "needs attention"}{" "}
                with {analytics.emailCompletionRate}% profile completion.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Action Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-amber-500" />
              Recommended Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analytics.withoutEmails > 0 && (
                <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-orange-50 to-orange-50/50 dark:from-orange-950/20 dark:to-orange-950/10 rounded-lg border border-orange-200 dark:border-orange-800">
                  <Mail className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
                      Missing Email Addresses
                    </p>
                    <p className="text-xs text-orange-700 dark:text-orange-300">
                      {analytics.withoutEmails} guests need email addresses for
                      digital invitations.
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-orange-300 text-orange-700"
                  >
                    {analytics.withoutEmails}
                  </Badge>
                </div>
              )}

              {analytics.unassignedTables > 0 && (
                <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-purple-50 to-purple-50/50 dark:from-purple-950/20 dark:to-purple-950/10 rounded-lg border border-purple-200 dark:border-purple-800">
                  <MapPin className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-purple-900 dark:text-purple-100">
                      Seating Arrangements Pending
                    </p>
                    <p className="text-xs text-purple-700 dark:text-purple-300">
                      {analytics.unassignedTables} guests await table
                      assignments.
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-purple-300 text-purple-700"
                  >
                    {analytics.unassignedTables}
                  </Badge>
                </div>
              )}

              {analytics.statusData.invited > 0 && (
                <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-blue-50/50 dark:from-blue-950/20 dark:to-blue-950/10 rounded-lg border border-blue-200 dark:border-blue-800">
                  <Users className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                      Follow Up Opportunities
                    </p>
                    <p className="text-xs text-blue-700 dark:text-blue-300">
                      {analytics.statusData.invited} guests haven't responded
                      yet.
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-blue-300 text-blue-700"
                  >
                    {analytics.statusData.invited}
                  </Badge>
                </div>
              )}

              {analytics.responseRate >= 80 && (
                <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-50 to-green-50/50 dark:from-green-950/20 dark:to-green-950/10 rounded-lg border border-green-200 dark:border-green-800">
                  <Award className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-green-900 dark:text-green-100">
                      Excellent Response Rate!
                    </p>
                    <p className="text-xs text-green-700 dark:text-green-300">
                      Your event has a {analytics.responseRate}% response rate -
                      well above average.
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-green-300 text-green-700"
                  >
                    <Star className="h-3 w-3 mr-1" />
                    {analytics.responseRate}%
                  </Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </TabsContent>
  );
};
