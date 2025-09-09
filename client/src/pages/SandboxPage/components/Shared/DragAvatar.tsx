import * as React from "react";
import { useSeating } from "@/pages/SandboxPage/contexts/SeatingContext";

export const DragAvatar: React.FC = () => {
  const { selectedGuest } = useSeating();
  const [pos, setPos] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    if (selectedGuest) {
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }
  }, [selectedGuest]);

  if (!selectedGuest) return null;

  const initials = selectedGuest.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className="fixed z-[100] pointer-events-none"
      style={{ left: pos.x + 12, top: pos.y + 12 }}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
        {initials}
      </div>
    </div>
  );
};
