import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import * as Typography from "@/components/ui/typography";
import { EyeIcon, EyeOff, LockIcon, MailIcon } from "lucide-react";
import React from "react";

export const SignupForm = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  return (
    <form className="flex flex-col gap-8 items-center">
      <div className="flex flex-col">
        <Typography.H2 className="border-b-0 pb-0">
          Sign up for a new Account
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
          />
        </div>
        <div className="relative flex items-center rounded-md border focus-within:ring-1 focus-within:ring-ring pl-2 max-w-2xl w-full">
          <LockIcon className="h-5 w-5 text-muted-foreground" />
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="border-0 focus-visible:ring-0 shadow-none bg-card dark:bg-card"
          />
          <Button
            variant="ghost"
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff /> : <EyeIcon />}
          </Button>
        </div>
        <div className="w-full flex justify-start">
          <Label className="cursor-pointer flex items-center gap-2">
            <Checkbox /> <Typography.Small>Remember me</Typography.Small>
          </Label>
        </div>
        <Button className="mt-8 w-full max-w-[90%]">Sign Up</Button>
      </div>
    </form>
  );
};
