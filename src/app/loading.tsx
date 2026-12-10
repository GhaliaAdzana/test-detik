import Container from "@/components/layout/Container";
import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <Container className="flex flex-col gap-4 py-4 xl:gap-6 xl:py-6">
      <Skeleton className="h-[121px] xl:hidden" />
      <div className="hidden gap-[26px] xl:flex">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-[111px] w-[190px]" />
        ))}
      </div>
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-[26px]">
        <div className="flex min-w-0 flex-1 flex-col gap-4 xl:w-main xl:flex-none xl:gap-6">
          <Skeleton className="aspect-square xl:aspect-auto xl:h-[390px]" />
          <Skeleton className="hidden h-[191px] xl:block" />
          <Skeleton className="h-[100px] xl:h-[161px]" />
          <Skeleton className="h-[100px] xl:h-[161px]" />
        </div>
        <div className="hidden flex-col gap-7 xl:flex xl:w-sidebar">
          <Skeleton className="h-40" />
          <Skeleton className="h-72" />
          <Skeleton className="h-48" />
        </div>
      </div>
    </Container>
  );
}
