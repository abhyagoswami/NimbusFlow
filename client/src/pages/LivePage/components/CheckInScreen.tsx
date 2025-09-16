import * as React from "react";
import { PagePanels } from "@/pages/LivePage/components/PagePanels";
import { Panel } from "@/pages/LivePage/components/Panel";
import { QRCodeComponent } from "@/pages/LivePage/components/QRCodeComponent";
import { ClaimCodePanel } from "@/pages/LivePage/components/ClaimCodePanel";
import { useIsMobile } from "@/hooks/use-mobile";

type CheckInScreenProps = {
  urlToShare: string;
  onSubmit: (code: string) => void;
};

export const CheckInScreen: React.FC<CheckInScreenProps> = ({
  urlToShare,
  onSubmit,
}) => {
  const isMobile = useIsMobile();

  return (
    <PagePanels
      laneWidthRem={6}
      left={
        !isMobile ? (
          <Panel
            title="Scan the QR Code to check-in!"
            description="Point your camera at the QR Code!"
          >
            <div className="h-full grid place-items-center px-2">
              <div className="w-full max-w-[clamp(16rem,60vw,30rem)]">
                <QRCodeComponent targetUrl={urlToShare} />
              </div>
            </div>
          </Panel>
        ) : null
      }
      right={
        <Panel
          title="Enter your claim code to check-in!"
          description="Check your emails to find your claim-code"
        >
          <div className="pt-2 w-full px-2 flex justify-center">
            <ClaimCodePanel maxLength={6} onSubmit={onSubmit} />
          </div>
        </Panel>
      }
    />
  );
};
