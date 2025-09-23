import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Key } from "@/pages/LivePage/helpers/keypad";

const KEYS: Key[] = [
  "7",
  "8",
  "9",
  "4",
  "5",
  "6",
  "1",
  "2",
  "3",
  "D",
  "0",
  "⏎",
];

export const Keypad: React.FC<{
  onPress?: (key: Key) => void;
  className?: string;
}> = ({ onPress, className }) => {
  return (
    <div
      className={cn(
        "grid gap-3 justify-center",
        "grid-cols-[repeat(3,var(--key))]",
        className,
      )}
      style={
        {
          "--key": "clamp(60px, 10vw, 80px)",
          "@media (max-width: 768px)": {
            "--key": "clamp(40px, 15vw, 60px)",
          },
        } as React.CSSProperties
      }
      aria-label="Numeric keypad"
    >
      {KEYS.map((k) => (
        <Button
          key={String(k)}
          type="button"
          variant="outline"
          className="w-[var(--key)] h-[var(--key)] p-0 text-2xl rounded-xl"
          onClick={(e) => {
            e.preventDefault();
            onPress?.(k);
          }}
          aria-label={k === "⏎" ? "Enter" : k === "D" ? "Clear" : `Digit ${k}`}
        >
          {k}
        </Button>
      ))}
    </div>
  );
};
