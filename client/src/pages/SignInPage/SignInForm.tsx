import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import * as Typography from "@/components/ui/typography";
import { LoginForm } from "@/pages/SignInPage/LoginForm";
import { SignupForm } from "@/pages/SignInPage/SignupForm";
import { LogInIcon, UserRoundPlus } from "lucide-react";
type SignInFormProps = {
  className?: string;
};

export const SignInForm = ({ className }: SignInFormProps) => {
  return (
    <div
      className={`${className} items-center flex flex-col gap-4 shadow-ring`}
    >
      <div className="flex flex-col items-center justify-center 2xl:mb-8">
        <img
          src="/nimbusflow-icon.png"
          alt="nimbusflow icon"
          className="w-14 sm:w-18 md:w-22"
        />
        <Typography.H3 className="border-b-0 -mt-4">NimbusFlow</Typography.H3>
      </div>
      <Tabs defaultValue="login" className="items-center w-full">
        <TabsList>
          <TabsTrigger value="login" className="cursor-pointer">
            <LogInIcon />
            Login
          </TabsTrigger>
          <TabsTrigger value="signup" className="cursor-pointer">
            <UserRoundPlus />
            Sign Up
          </TabsTrigger>
        </TabsList>
        <TabsContent value="login" className="w-full">
          <LoginForm />
        </TabsContent>
        <TabsContent value="signup" className="w-full">
          <SignupForm />
        </TabsContent>
      </Tabs>
    </div>
  );
};
