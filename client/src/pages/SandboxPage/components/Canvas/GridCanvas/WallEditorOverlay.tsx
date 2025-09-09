import { useRef, useEffect } from "react";

interface WallEditorOverlayProps {
  isVisible: boolean;
  screenPosition: { x: number; y: number } | null;
  value: string;
  onValueChange: (value: string) => void;
  onCommit: () => void;
  onCancel: () => void;
}

export const WallEditorOverlay: React.FC<WallEditorOverlayProps> = ({
  isVisible,
  screenPosition,
  value,
  onValueChange,
  onCommit,
  onCancel,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isVisible && screenPosition && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isVisible, screenPosition]);

  if (!isVisible || !screenPosition) return null;

  return (
    <input
      ref={inputRef}
      className="absolute z-20 px-2 py-1 text-xs rounded border bg-background"
      style={{
        left: screenPosition.x,
        top: screenPosition.y,
        transform: "translate(-50%, -100%)",
      }}
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      onBlur={onCommit}
      onKeyDown={(e) => {
        if (e.key === "Enter") onCommit();
        if (e.key === "Escape") onCancel();
      }}
    />
  );
};
