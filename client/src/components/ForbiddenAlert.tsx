import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import Typography from "@/components/ui/typography";
import { AlertTriangle, LogIn } from "lucide-react";
import { useNavigate } from "react-router";

export const ForbiddenAlert = () => {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-center">
      <Alert className="text-start max-w-lg" variant={"destructive"}>
        <AlertTriangle className="w-4 h-4" />
        <AlertTitle>Forbidden</AlertTitle>
        <AlertDescription>
          You are not authorized to access this page.
          <Button
            variant={"outline"}
            className="text-primary"
            onClick={() => navigate("/signin")}
          >
            <LogIn className="w-4 h-4" />
            <Typography.Small>Sign In</Typography.Small>
          </Button>
        </AlertDescription>
      </Alert>
    </div>
  );
};
