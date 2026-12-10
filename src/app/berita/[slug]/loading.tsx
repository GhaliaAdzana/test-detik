import Container from "@/components/layout/Container";
import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <Container className="flex flex-col gap-4 py-4 xl:gap-6 xl:py-6">
      <Skeleton className="mx-auto hidden h-[250px] w-[400px] xl:block" />
      <Skeleton className="hidden h-4 w-40 xl:block" />
      <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:gap-[26px]">
        <div className="flex min-w-0 flex-1 flex-col gap-6 xl:w-main xl:flex-none">
          <Skeleton className="mx-auto h-16 w-4/5" />
          <Skeleton className="aspect-video xl:h-[390px]" />
          <div className="flex items-start gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <Skeleton className="h-5" />
              <Skeleton className="h-5" />
              <Skeleton className="h-5 w-4/5" />
              <Skeleton className="h-5 w-2/3" />
            </div>
            <Skeleton className="hidden h-[600px] w-[160px] shrink-0 xl:block" />
          </div>
        </div>
        <div className="hidden flex-col gap-7 xl:flex xl:w-sidebar">
          <Skeleton className="h-64" />
          <Skeleton className="h-72" />
          <Skeleton className="h-40" />
        </div>
      </div>
    </Container>
  );
}
