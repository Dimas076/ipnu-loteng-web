import { MainLayout } from "@/components/layouts/MainLayout";
import { Skeleton } from "@/components/ui/skeleton";

export default function GaleriLoading() {
  return (
    <MainLayout>
      <div className="bg-background py-8 md:py-12 border-b border-border/60">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="space-y-2 mb-8">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-9 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden bg-card border border-border/60">
                <Skeleton className="w-full h-full rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
