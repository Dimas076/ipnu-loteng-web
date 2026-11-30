import { MainLayout } from "@/components/layouts/MainLayout";
import { Skeleton } from "@/components/ui/skeleton";

export default function BeritaLoading() {
  return (
    <MainLayout>
      <div className="bg-background py-8 md:py-12 border-b border-border/60">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-9 w-64" />
              <Skeleton className="h-4 w-80" />
            </div>
            <Skeleton className="h-10 w-full sm:w-72 rounded-lg" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main content column */}
            <div className="lg:col-span-8 space-y-8">
              {/* Headline article skeleton */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-8 border-b border-border/60">
                <div className="md:col-span-7">
                  <Skeleton className="w-full aspect-[16/10] rounded-xl" />
                </div>
                <div className="md:col-span-5 flex flex-col justify-center space-y-3">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-7 w-full" />
                  <Skeleton className="h-7 w-3/4" />
                  <Skeleton className="h-14 w-full" />
                </div>
              </div>

              {/* Grid cards skeleton */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex flex-col space-y-3 bg-card border border-border/60 rounded-xl p-4">
                    <Skeleton className="w-full aspect-[16/10] rounded-lg" />
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar column */}
            <div className="lg:col-span-4 hidden lg:block">
              <div className="bg-card rounded-xl p-6 border border-border/70 space-y-5">
                <Skeleton className="h-5 w-32" />
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex gap-3">
                      <Skeleton className="w-5 h-6 shrink-0" />
                      <div className="space-y-2 flex-1">
                        <Skeleton className="h-3 w-16" />
                        <Skeleton className="h-4 w-full" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
