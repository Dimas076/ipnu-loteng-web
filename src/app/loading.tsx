import { MainLayout } from "@/components/layouts/MainLayout";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <MainLayout>
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl py-8 sm:py-12 md:py-16">
        {/* Hero Section Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-7 space-y-5">
            <Skeleton className="h-7 w-48 rounded-full" />
            <div className="space-y-3">
              <Skeleton className="h-10 sm:h-12 w-full max-w-lg" />
              <Skeleton className="h-10 sm:h-12 w-3/4" />
            </div>
            <div className="space-y-2 pt-2">
              <Skeleton className="h-4 w-full max-w-md" />
              <Skeleton className="h-4 w-5/6 max-w-md" />
            </div>
            <div className="flex gap-3 pt-3">
              <Skeleton className="h-11 w-32 rounded-lg" />
              <Skeleton className="h-11 w-36 rounded-lg" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <Skeleton className="w-full aspect-[4/3] rounded-2xl" />
          </div>
        </div>

        {/* Stats Strip Skeleton */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-card border border-border/70 rounded-xl mb-16">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2 flex flex-col items-center">
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-4 w-28" />
            </div>
          ))}
        </div>

        {/* Cards Section Skeleton */}
        <div className="space-y-6">
          <div className="flex flex-col items-center space-y-2 mb-8">
            <Skeleton className="h-8 w-44" />
            <Skeleton className="h-4 w-72" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="p-6 border border-border/70 rounded-xl space-y-4 bg-card">
                <Skeleton className="h-10 w-10 rounded-lg" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-16 w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
