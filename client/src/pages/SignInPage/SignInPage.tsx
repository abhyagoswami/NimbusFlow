import { BorderBeam } from "@/components/magicui/border-beam";
import { SignInForm } from "@/pages/SignInPage/SignInForm";
import { SignInImageContainer } from "@/pages/SignInPage/SignInImageContainer";
import { useState, useEffect } from "react";

export const SignInPage = () => {
  const [showBorder, setShowBorder] = useState(false);
  const [showBackground, setShowBackground] = useState(true);

  useEffect(() => {
    // the delay is in the duration of the css
    const borderTimer = setTimeout(() => {
      setShowBorder(true);
      setShowBackground(false);
    }, 0);

    return () => clearTimeout(borderTimer);
  }, []);

  return (
    <div className="space-y-6 container py-6 xl:py-12 2xl:py-16 xl:px-6 lg:px-4 px-2">
      {/* TODO: MAYBE REMOVE THE HEIGHT LATER */}
      <div className="bg-card flex max-h-[75svh] md:h-[75svh] rounded-3xl relative">
        <SignInImageContainer className="hidden lg:flex lg:w-[55%] bg-background items-center justify-center isolate z-5 rounded-3xl rounded-r-none overflow-hidden relative" />
        <SignInForm className="w-full lg:w-[45%] flex p-8 bg-card isolate z-15 rounded-3xl rounded-l-none" />
        {/* slanted border with beam animations - fades out on load */}
        <div
          className={`absolute top-0 left-0 w-full lg:w-[98%] lg:translate-x-10 lg:-translate-y-2 lg:h-[98%] h-full rounded-lg rotate-6 border-2 2xl:border-3 border-foreground/45 z-10 overflow-hidden transition-all duration-600 ease-out ${
            showBorder ? "opacity-100" : "opacity-0"
          } ${showBackground ? "z-50 dark:bg-white bg-black" : "bg-transparent"}`}
        >
          <BorderBeam duration={10} size={250} borderWidth={2} />
          <BorderBeam delay={5} duration={10} size={250} borderWidth={2} />
        </div>
      </div>
    </div>
  );
};
