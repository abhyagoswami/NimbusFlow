import { useState, useEffect, useCallback } from "react";

interface VisualPreferences {
  showGridLines: boolean;
  showAxisLines: boolean;
  snapToGrid: boolean;
}

const DEFAULT_PREFERENCES: VisualPreferences = {
  showGridLines: true,
  showAxisLines: true,
  snapToGrid: true,
};

const STORAGE_KEY = "nimbusflow-visual-preferences";

export const useVisualPreferences = () => {
  const [preferences, setPreferences] =
    useState<VisualPreferences>(DEFAULT_PREFERENCES);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as VisualPreferences;
        const validatedPreferences = {
          showGridLines:
            parsed.showGridLines ?? DEFAULT_PREFERENCES.showGridLines,
          showAxisLines:
            parsed.showAxisLines ?? DEFAULT_PREFERENCES.showAxisLines,
          snapToGrid: parsed.snapToGrid ?? DEFAULT_PREFERENCES.snapToGrid,
        };
        setPreferences(validatedPreferences);
      }
    } catch (error) {
      console.warn(
        "Failed to load visual preferences from localStorage:",
        error,
      );
      setPreferences(DEFAULT_PREFERENCES);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const savePreferences = useCallback((newPreferences: VisualPreferences) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newPreferences));
      setPreferences(newPreferences);
    } catch (error) {
      console.warn("Failed to save visual preferences to localStorage:", error);
      setPreferences(newPreferences);
    }
  }, []);

  const setShowGridLines = useCallback(
    (value: boolean) => {
      savePreferences({ ...preferences, showGridLines: value });
    },
    [preferences, savePreferences],
  );

  const setShowAxisLines = useCallback(
    (value: boolean) => {
      savePreferences({ ...preferences, showAxisLines: value });
    },
    [preferences, savePreferences],
  );

  const setSnapToGrid = useCallback(
    (value: boolean) => {
      savePreferences({ ...preferences, snapToGrid: value });
    },
    [preferences, savePreferences],
  );

  const resetToDefaults = useCallback(() => {
    savePreferences(DEFAULT_PREFERENCES);
  }, [savePreferences]);

  const updatePreferences = useCallback(
    (updates: Partial<VisualPreferences>) => {
      savePreferences({ ...preferences, ...updates });
    },
    [preferences, savePreferences],
  );

  return {
    preferences,
    isLoaded,
    showGridLines: preferences.showGridLines,
    showAxisLines: preferences.showAxisLines,
    snapToGrid: preferences.snapToGrid,
    setShowGridLines,
    setShowAxisLines,
    setSnapToGrid,
    resetToDefaults,
    updatePreferences,
  };
};
