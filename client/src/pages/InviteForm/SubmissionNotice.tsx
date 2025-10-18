import { Card, CardContent } from "@/components/ui/card";
import Typography from "@/components/ui/typography";
import { CheckCircle } from "lucide-react";

export const SubmissionNotice = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="flex-1">
        <div className="px-2 sm:px-4 lg:px-6 container mx-auto py-6 relative">
          <div className="flex items-center justify-center min-h-[calc(100vh-12rem)]">
            <Card className="w-full max-w-lg">
              <CardContent className="p-8 text-center space-y-6">
                <div className="flex items-center justify-center">
                  <CheckCircle className="h-16 w-16 text-green-500" />
                </div>
                <div className="space-y-4">
                  <Typography.H2 className="text-green-700 dark:text-green-400">
                    Thank you for submitting your RSVP!
                  </Typography.H2>
                  <Typography.P className="text-muted-foreground">
                    We have received your response and will be in touch with any
                    additional details.
                  </Typography.P>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};
