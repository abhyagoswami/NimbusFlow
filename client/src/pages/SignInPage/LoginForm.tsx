import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import * as Typography from "@/components/ui/typography";
import { useAuth } from "@/contexts/AuthContext";
import { EyeIcon, EyeOff, LockIcon, MailIcon } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const LoginForm = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email || !password) {
      return;
    }

    try {
      await login({ email, password });
      navigate("/dashboard");
      toast.success(`Welcome back!`);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 items-center">
      <div className="flex flex-col">
        <Typography.H2 className="border-b-0 pb-0">
          Sign in to your Account
        </Typography.H2>
        <Typography.Muted className="lg:text-sm text-xs">
          Enter your email & password to continue
        </Typography.Muted>
      </div>
      <div className="w-full max-w-sm space-y-3 flex-col flex items-center">
        <div className="relative flex items-center rounded-md border focus-within:ring-1 focus-within:ring-ring pl-2 max-w-2xl w-full">
          <MailIcon className="h-5 w-5 text-muted-foreground" />
          <Input
            type="email"
            placeholder="Email"
            className="border-0 focus-visible:ring-0 shadow-none bg-card dark:bg-card"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
            autoComplete="email"
          />
        </div>
        <div className="relative flex items-center rounded-md border focus-within:ring-1 focus-within:ring-ring pl-2 max-w-2xl w-full">
          <LockIcon className="h-5 w-5 text-muted-foreground" />
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="border-0 focus-visible:ring-0 shadow-none bg-card dark:bg-card"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
            autoComplete="current-password"
          />
          <Button
            variant="ghost"
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            disabled={isLoading}
          >
            {showPassword ? <EyeOff /> : <EyeIcon />}
          </Button>
        </div>
        <div className="w-full flex justify-start">
          <Label className="cursor-pointer flex items-center gap-2">
            <Checkbox
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked === true)}
              disabled={isLoading}
            />
            <Typography.Small>Remember me</Typography.Small>
          </Label>
        </div>
        <Button
          className="mt-8 w-full max-w-[90%]"
          type="submit"
          disabled={isLoading || !email || !password}
        >
          {isLoading ? "Signing in..." : "Log In"}
        </Button>
      </div>
    </form>
  );
};
