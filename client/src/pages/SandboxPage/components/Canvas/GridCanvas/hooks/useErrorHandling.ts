import { useState, useCallback, useRef } from "react";

export const useErrorHandling = () => {
  const [error, setError] = useState<string | null>(null);
  const errorTimer = useRef<number | null>(null);

  const showError = useCallback((msg: string) => {
    setError(msg);
    if (errorTimer.current) window.clearTimeout(errorTimer.current);
    errorTimer.current = window.setTimeout(() => setError(null), 2000);
  }, []);

  return {
    error,
    showError,
  };
};
