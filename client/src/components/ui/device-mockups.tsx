import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface MacBookProps {
  children: ReactNode;
  className?: string;
  screenClassName?: string;
}

export const MacBook = ({
  children,
  className,
  screenClassName,
}: MacBookProps) => {
  return (
    <div className={cn("relative", className)}>
      {/* MacBook Body */}
      <div className="bg-gray-800 rounded-lg p-4 shadow-2xl">
        {/* Screen Bezel */}
        <div className="bg-black rounded-lg p-2">
          {/* Mac Controls */}
          <div className="flex items-center gap-2 mb-3 pl-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>

          {/* Screen Content */}
          <div
            className={cn(
              "bg-white rounded-sm overflow-hidden aspect-[16/10]",
              screenClassName,
            )}
          >
            {children}
          </div>
        </div>
      </div>

      {/* MacBook Base */}
      <div className="h-2 bg-gray-700 rounded-b-xl mx-4 shadow-lg"></div>
    </div>
  );
};

interface iPhoneProps {
  children: ReactNode;
  className?: string;
  screenClassName?: string;
}

export const IPhone = ({
  children,
  className,
  screenClassName,
}: iPhoneProps) => {
  return (
    <div className={cn("relative", className)}>
      {/* iPhone Body */}
      <div className="bg-gray-900 rounded-[2.5rem] p-2 shadow-2xl">
        {/* Screen */}
        <div
          className={cn(
            "bg-black rounded-[2rem] overflow-hidden aspect-[9/19.5] relative",
            screenClassName,
          )}
        >
          {/* Notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-10"></div>

          {/* Screen Content */}
          <div className="h-full w-full bg-white">{children}</div>
        </div>
      </div>
    </div>
  );
};

interface BrowserWindowProps {
  children: ReactNode;
  className?: string;
  url?: string;
  title?: string;
}

export const BrowserWindow = ({
  children,
  className,
  url = "nimbusflow.com",
  title = "NimbusFlow",
}: BrowserWindowProps) => {
  return (
    <div
      className={cn(
        "bg-white rounded-lg shadow-2xl overflow-hidden",
        className,
      )}
    >
      {/* Browser Header */}
      <div className="bg-gray-100 px-4 py-3 flex items-center gap-3 border-b">
        {/* Traffic Lights */}
        <div className="flex gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>

        {/* Address Bar */}
        <div className="flex-1 bg-white rounded-md px-3 py-1 text-sm text-gray-600 border">
          🔒 {url}
        </div>

        {/* Tab Title */}
        <div className="text-sm text-gray-700 font-medium">{title}</div>
      </div>

      {/* Content */}
      <div className="bg-white">{children}</div>
    </div>
  );
};
