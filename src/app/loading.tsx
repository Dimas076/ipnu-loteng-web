import { MainLayout } from "@/components/layouts/MainLayout";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <MainLayout>
      {/* Full-Bleed Centered Hero Skeleton */}
      <div className="bg-surface-container border-b border-border/60 py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl flex flex-col items-center text-center space-y-5">
          <Skeleton className="h-7 w-48 rounded-full" />
          <Skeleton className="h-12 sm:h-16 w-full max-w-2xl" />
          <Skeleton className="h-12 sm:h-16 w-3/4 max-w-xl" />
          <div className="space-y-2 w-full max-w-xl pt-1">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6 mx-auto" />
          </div>
          <div className="flex gap-3 pt-3">
            <Skeleton className="h-12 w-40 rounded-full" />
            <Skeleton className="h-12 w-36 rounded-full" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 max-w-6xl mt-14 pt-6 border-t border-border/60">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2 flex flex-col items-center">
                <Skeleton className="h-9 w-20" />
                <Skeleton className="h-4 w-28" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cards Section Skeleton */}
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl py-14 space-y-6">
        <div className="flex flex-col items-center space-y-2 mb-8">
          <Skeleton className="h-8 w-44" />
          <Skeleton className="h-4 w-72" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="p-6 border border-border/70 rounded-xl space-y-4 bg-card">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-16 w-full" />
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
