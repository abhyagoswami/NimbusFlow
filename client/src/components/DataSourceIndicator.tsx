import { shouldUseStaticData } from "@/config";

export const DataSourceIndicator = () => {
  // Only show in development
  if (import.meta.env.PROD) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div
        className={`px-3 py-2 rounded-full text-xs font-medium border shadow-lg ${
          shouldUseStaticData()
            ? "bg-orange-100 text-orange-800 border-orange-200"
            : "bg-green-100 text-green-800 border-green-200"
        }`}
      >
        {shouldUseStaticData() ? "📁 Static Data" : "🌐 API Data"}
      </div>
    </div>
  );
};
