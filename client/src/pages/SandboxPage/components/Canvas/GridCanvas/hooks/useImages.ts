import { useState, useRef, useCallback, useEffect } from "react";
import type { Project } from "@/types/Project";

export interface ImageTransform {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
  width: number;
  height: number;
  centerX?: number;
  centerY?: number;
}

export interface CanvasImage {
  id: string;
  image: HTMLImageElement;
  transform: ImageTransform;
  url: string;
}

export const useImages = (
  showError: (msg: string) => void,
  onImageAdded?: (imageId: string) => void,
  project?: Project,
) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<CanvasImage[]>([]);
  const [showImages, setShowImages] = useState<boolean>(true);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const urlsToRevokeRef = useRef<Set<string>>(new Set());

  const triggerAddImage = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleImageChange: React.ChangeEventHandler<HTMLInputElement> =
    useCallback(
      (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
          showError("Please select an image file.");
          return;
        }

        const url = URL.createObjectURL(file);
        urlsToRevokeRef.current.add(url);

        const img = new window.Image();
        img.onload = () => {
          // Calculate dimensions and center position at origin
          const imageWidth = Math.min(800, img.naturalWidth);
          const imageHeight = Math.min(600, img.naturalHeight);

          const newImage: CanvasImage = {
            id: `image-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            image: img,
            url,
            transform: {
              x: -imageWidth / 2, // Center horizontally at origin
              y: -imageHeight / 2, // Center vertically at origin
              scaleX: 1,
              scaleY: 1,
              rotation: 0,
              width: imageWidth,
              height: imageHeight,
            },
          };

          setImages((prev) => [...prev, newImage]);
          setShowImages(true);

          // Call the callback to notify that an image was added
          onImageAdded?.(newImage.id);
        };
        img.onerror = () => {
          showError("Failed to load image.");
          URL.revokeObjectURL(url);
          urlsToRevokeRef.current.delete(url);
        };
        img.src = url;

        e.target.value = "";
      },
      [showError, onImageAdded],
    );

  const handleImageTransform = useCallback(
    (imageId: string, newTransform: Partial<ImageTransform>) => {
      setImages((prev) =>
        prev.map((img) =>
          img.id === imageId
            ? { ...img, transform: { ...img.transform, ...newTransform } }
            : img,
        ),
      );
    },
    [],
  );

  const handleImageSelect = useCallback((imageId: string | null) => {
    setSelectedImageId(imageId);
  }, []);

  const deleteImage = useCallback((imageId: string) => {
    setImages((prev) => {
      const imageToDelete = prev.find((img) => img.id === imageId);
      if (imageToDelete) {
        URL.revokeObjectURL(imageToDelete.url);
        urlsToRevokeRef.current.delete(imageToDelete.url);
      }
      return prev.filter((img) => img.id !== imageId);
    });

    // Clear selection if deleted image was selected
    setSelectedImageId((prev) => (prev === imageId ? null : prev));
  }, []);

  const clearAllImages = useCallback(() => {
    // Revoke all URLs
    images.forEach((img) => {
      URL.revokeObjectURL(img.url);
    });
    urlsToRevokeRef.current.clear();

    setImages([]);
    setSelectedImageId(null);
  }, [images]);

  // Load images from project data when project changes
  useEffect(() => {
    const loadProjectImages = async () => {
      if (!project?.floorplandata?.images) {
        setImages([]);
        return;
      }

      try {
        const loadedImages: CanvasImage[] = [];

        for (const imageData of project.floorplandata.images) {
          // Skip invisible images
          if (imageData.visible === false) continue;

          try {
            const img = new window.Image();

            // Wait for image to load
            await new Promise<void>((resolve, reject) => {
              img.onload = () => resolve();
              img.onerror = () =>
                reject(new Error(`Failed to load image: ${imageData.src}`));
              img.src = imageData.src;
            });

            const canvasImage: CanvasImage = {
              id: imageData.id,
              image: img,
              url: imageData.src, // Use the src path directly
              transform: imageData.transform,
            };

            loadedImages.push(canvasImage);
          } catch (error) {
            console.error(`Failed to load image ${imageData.src}:`, error);
            showError(
              `Failed to load image: ${imageData.alt || imageData.src}`,
            );
          }
        }

        setImages(loadedImages);
        console.log(`Loaded ${loadedImages.length} images from project data`);
      } catch (error) {
        console.error("Failed to load project images:", error);
        showError("Failed to load project images");
      }
    };

    loadProjectImages();
  }, [project?.id, project?.floorplandata?.images, showError]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      urlsToRevokeRef.current.forEach((url) => {
        URL.revokeObjectURL(url);
      });
      // eslint-disable-next-line react-hooks/exhaustive-deps
      urlsToRevokeRef.current.clear();
    };
  }, []);

  return {
    fileInputRef,
    images,
    showImages,
    setShowImages,
    selectedImageId,
    triggerAddImage,
    handleImageChange,
    handleImageTransform,
    handleImageSelect,
    deleteImage,
    clearAllImages,
  };
};
