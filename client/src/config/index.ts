// Environment configuration for data source
export const config = {
  // Check for static flag in various ways
  useStaticData:
    // 1. Check Vite environment variable
    import.meta.env.VITE_USE_STATIC_DATA === "true" ||
    // 2. Check command line args (passed via package.json scripts)
    import.meta.env.MODE === "static" ||
    // 3. Check URL params for development (optional)
    (typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).has("static")),

  // API configuration
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",

  // Development helpers
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
} as const;

// Type-safe way to check if we should use static data
export const shouldUseStaticData = () => config.useStaticData;

// Debug helper
if (config.isDevelopment) {
  console.log("🔧 Data Source Config:", {
    useStaticData: config.useStaticData,
    apiBaseUrl: config.apiBaseUrl,
    mode: import.meta.env.MODE,
  });
}
