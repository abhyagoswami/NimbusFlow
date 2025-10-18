import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import * as Typography from "@/components/ui/typography";
import { useAuth } from "@/contexts/AuthContext";
import { EyeIcon, EyeOff, LockIcon, MailIcon, UserIcon } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const SignupForm = () => {
  const { register, login, isLoading } = useAuth();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [name, setName] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email || !password || !name) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      await register({
        email,
        password,
        name,
        role: "staff", // Default role for new registrations
      });
      await login({ email, password });
      toast.success(`Registration successful! Welcome, ${name}!`);
      navigate("/dashboard");

      // Reset form on success
      setEmail("");
      setPassword("");
      setName("");
    } catch (error) {
      // Error handling is done in the auth context via toast
      console.error("Registration failed:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 items-center">
      <div className="flex flex-col">
        <Typography.H2 className="border-b-0 pb-0">
          Sign up for a new Account
        </Typography.H2>
        <Typography.Muted className="lg:text-sm text-xs">
          Enter your details to create an account
        </Typography.Muted>
      </div>
      <div className="w-full max-w-sm space-y-3 flex-col flex items-center">
        <div className="relative flex items-center rounded-md border focus-within:ring-1 focus-within:ring-ring pl-2 max-w-2xl w-full">
          <UserIcon className="h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Full Name"
            className="border-0 focus-visible:ring-0 shadow-none bg-card dark:bg-card"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>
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
        <Button
          className="mt-8 w-full max-w-[90%]"
          type="submit"
          disabled={isLoading || !email || !password || !name}
        >
          {isLoading ? "Creating Account..." : "Sign Up"}
        </Button>
      </div>
    </form>
  );
};
