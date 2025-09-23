import { useState, useRef, useCallback, useEffect } from "react";

interface FloorplanTransform {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
  width: number;
  height: number;
}

export const useFloorplan = (showError: (msg: string) => void) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [floorplanImg, setFloorplanImg] = useState<HTMLImageElement | null>(
    null,
  );
  const [showFloorplan, setShowFloorplan] = useState<boolean>(true);
  const [selectedFloorplan, setSelectedFloorplan] = useState<boolean>(false);
  const [floorplanTransform, setFloorplanTransform] =
    useState<FloorplanTransform>({
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      rotation: 0,
      width: 800,
      height: 600,
    });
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
          // Reset transform when new image is loaded
          setFloorplanTransform({
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            rotation: 0,
            width: 800,
            height: 600,
          });
        };
        img.onerror = () => {
          showError("Failed to load image.");
        };
        img.src = url;

        e.target.value = "";
      },
      [showError],
    );

  const handleFloorplanTransform = useCallback(
    (newTransform: Partial<FloorplanTransform>) =>
      setFloorplanTransform((prev) => ({ ...prev, ...newTransform })),
    [],
  );

  const handleFloorplanSelect = useCallback(
    (selected: boolean) => setSelectedFloorplan(selected),
    [],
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
    selectedFloorplan,
    floorplanTransform,
    triggerAddFloorplan,
    handleFloorplanChange,
    handleFloorplanTransform,
    handleFloorplanSelect,
  };
};
