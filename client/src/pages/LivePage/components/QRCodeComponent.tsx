import React from "react";
import QRCode from "react-qr-code";
import { cn } from "@/lib/utils";

type QRCodeGeneratorProps = {
  targetUrl: string;
  className?: string;
  
};

export const QRCodeComponent: React.FC<QRCodeGeneratorProps> = ({
  targetUrl,
  className,
}) => {
  return (
    <div className={cn("text-card-foreground", className)}>
      <QRCode
        value={targetUrl}
        fgColor="currentColor"
        bgColor="transparent"
        style={{ width: "100%", height: "auto" }}
      />
    </div>
  );
};
