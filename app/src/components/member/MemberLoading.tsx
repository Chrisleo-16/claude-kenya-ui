import { Skeleton } from "@/components/states/Loaders";

/** Loading state inside the member shell: same radii and rhythm as the pages, so nothing jumps. */
export function MemberLoading({ title = "Loading" }: { title?: string }) {
  return (
    <div aria-busy="true" className="space-y-5">
      <p className="sr-only" role="status">{title}</p>
      <Skeleton className="h-7 w-56 rounded-[6px]" />
      <Skeleton className="h-4 w-80 max-w-full rounded-[6px]" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-[108px] rounded-[10px]" />)}</div>
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]"><Skeleton className="h-72 rounded-[10px]" /><Skeleton className="h-72 rounded-[10px]" /></div>
    </div>
  );
}
