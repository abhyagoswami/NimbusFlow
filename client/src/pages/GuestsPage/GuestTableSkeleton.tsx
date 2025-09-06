import { Skeleton } from "@/components/ui/skeleton";

export const GuestRowSkeleton = () => {
  return (
    <tr className="border-b border-border">
      {/* Checkbox */}
      <td className="p-4">
        <Skeleton className="h-4 w-4 rounded" />
      </td>

      {/* Name */}
      <td className="p-4">
        <Skeleton className="h-5 w-32" />
      </td>

      {/* Email */}
      <td className="p-4">
        <Skeleton className="h-5 w-48" />
      </td>

      {/* Status */}
      <td className="p-4">
        <Skeleton className="h-6 w-20 rounded-full" />
      </td>

      {/* Role */}
      <td className="p-4">
        <Skeleton className="h-5 w-16" />
      </td>

      {/* Guest Count */}
      <td className="p-4">
        <Skeleton className="h-5 w-8" />
      </td>

      {/* Table */}
      <td className="p-4">
        <Skeleton className="h-5 w-12" />
      </td>

      {/* Tags */}
      <td className="p-4">
        <div className="flex gap-1">
          <Skeleton className="h-5 w-12 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      </td>

      {/* Actions */}
      <td className="p-4">
        <div className="flex gap-2">
          <Skeleton className="h-8 w-8 rounded" />
          <Skeleton className="h-8 w-8 rounded" />
        </div>
      </td>
    </tr>
  );
};

export const GuestTableSkeleton = ({ rows = 10 }: { rows?: number }) => {
  return (
    <div className="space-y-4">
      {/* Table controls skeleton */}
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          <Skeleton className="h-10 w-64" /> {/* Search */}
          <Skeleton className="h-10 w-32" /> {/* Filter */}
          <Skeleton className="h-10 w-24" /> {/* Sort */}
        </div>
        <Skeleton className="h-10 w-32" /> {/* Add guest button */}
      </div>

      {/* Table skeleton */}
      <div className="border rounded-lg">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr className="border-b border-border">
              <th className="p-4 text-left">
                <Skeleton className="h-4 w-4" />
              </th>
              <th className="p-4 text-left">
                <Skeleton className="h-5 w-16" />
              </th>
              <th className="p-4 text-left">
                <Skeleton className="h-5 w-12" />
              </th>
              <th className="p-4 text-left">
                <Skeleton className="h-5 w-16" />
              </th>
              <th className="p-4 text-left">
                <Skeleton className="h-5 w-12" />
              </th>
              <th className="p-4 text-left">
                <Skeleton className="h-5 w-16" />
              </th>
              <th className="p-4 text-left">
                <Skeleton className="h-5 w-12" />
              </th>
              <th className="p-4 text-left">
                <Skeleton className="h-5 w-12" />
              </th>
              <th className="p-4 text-left">
                <Skeleton className="h-5 w-16" />
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }).map((_, idx) => (
              <GuestRowSkeleton key={idx} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination skeleton */}
      <div className="flex justify-between items-center">
        <Skeleton className="h-5 w-32" /> {/* Results count */}
        <div className="flex gap-2">
          <Skeleton className="h-8 w-8" />
          <Skeleton className="h-8 w-8" />
          <Skeleton className="h-8 w-8" />
          <Skeleton className="h-8 w-8" />
        </div>
      </div>
    </div>
  );
};
