import { MainLayout } from "@/components/layouts/MainLayout";
import { Skeleton } from "@/components/ui/skeleton";

export default function AgendaLoading() {
  return (
    <MainLayout>
      <div className="bg-background py-8 md:py-12 border-b border-border/60">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="space-y-2 mb-8">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-9 w-56" />
            <Skeleton className="h-4 w-72" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-card border border-border/70 rounded-xl p-5 flex flex-col sm:flex-row gap-4">
                  <Skeleton className="w-full sm:w-44 h-32 rounded-lg shrink-0" />
                  <div className="flex-1 space-y-3">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 hidden lg:block">
              <div className="bg-card border border-border/70 rounded-xl p-5 space-y-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-48 w-full rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
