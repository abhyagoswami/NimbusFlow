import { useState, useRef, useCallback, useEffect } from "react";

export const useFloorplan = (showError: (msg: string) => void) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [floorplanImg, setFloorplanImg] = useState<HTMLImageElement | null>(
    null,
  );
  const [showFloorplan, setShowFloorplan] = useState<boolean>(true);
  const revokeUrlRef = useRef<string | null>(null);

  const triggerAddFloorplan = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFloorplanChange: React.ChangeEventHandler<HTMLInputElement> =
    useCallback(
      (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
          showError("Please select an image file.");
          return;
        }
        if (revokeUrlRef.current) {
          URL.revokeObjectURL(revokeUrlRef.current);
          revokeUrlRef.current = null;
        }
        const url = URL.createObjectURL(file);
        revokeUrlRef.current = url;

        const img = new window.Image();
        img.onload = () => {
          setFloorplanImg(img);
          setShowFloorplan(true);
        };
        img.onerror = () => {
          showError("Failed to load image.");
        };
        img.src = url;

        e.target.value = "";
      },
      [showError],
    );

  useEffect(() => {
    return () => {
      if (revokeUrlRef.current) {
        URL.revokeObjectURL(revokeUrlRef.current);
        revokeUrlRef.current = null;
      }
    };
  }, []);

  return {
    fileInputRef,
    floorplanImg,
    showFloorplan,
    setShowFloorplan,
    triggerAddFloorplan,
    handleFloorplanChange,
  };
};
