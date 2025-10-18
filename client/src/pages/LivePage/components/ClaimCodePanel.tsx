import * as React from "react";
import { ClaimCodeInput } from "@/pages/LivePage/components/ClaimCodeInput";
import { Keypad } from "@/pages/LivePage/components/Keypad";
import { applyKey } from "@/pages/LivePage/helpers/keypad";
import type { Key } from "@/pages/LivePage/helpers/keypad";

type Props = {
  maxLength?: number;
  onSubmit?: (code: string) => void;
};

export const ClaimCodePanel: React.FC<Props> = React.memo(
  ({ maxLength = 6, onSubmit }) => {
    const [otp, setOtp] = React.useState("");

    const handlePress = React.useCallback(
      (k: Key) => {
        if (k === "⏎") {
          if (otp.length === maxLength) onSubmit?.(otp);
          return;
        }
        setOtp((s) => applyKey(s, k, maxLength));
      },
      [otp, maxLength, onSubmit],
    );

    const handleComplete = React.useCallback(() => {
      if (otp.length === maxLength) {
        onSubmit?.(otp);
        setOtp("");
      }
    }, [otp, maxLength, onSubmit]);

    return (
      <div className="w-full max-w-[min(28rem,92%)] mx-auto flex flex-col items-stretch gap-6">
        <ClaimCodeInput
          value={otp}
          onChange={setOtp}
          maxLength={maxLength}
          onSubmit={handleComplete}
        />
        <Keypad onPress={handlePress} />
      </div>
    );
  },
);
