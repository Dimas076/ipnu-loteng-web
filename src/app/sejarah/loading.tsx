import { MainLayout } from "@/components/layouts/MainLayout";
import { Skeleton } from "@/components/ui/skeleton";

export default function SejarahLoading() {
  return (
    <MainLayout>
      <div className="bg-background py-10 sm:py-14 border-b border-border/60">
        <div className="container mx-auto px-4 max-w-3xl flex flex-col items-center space-y-3">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 sm:py-14 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <Skeleton className="w-full aspect-[16/10] sm:aspect-[4/3] rounded-xl" />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-3/4" />
            <div className="space-y-3 pt-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
