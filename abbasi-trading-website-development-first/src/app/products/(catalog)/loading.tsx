import { Container } from "@/components/ui";

export default function Loading() {
  return (
    <Container className="py-12" >
      <div role="status" aria-label="در حال بارگذاری" className="animate-pulse">
        <div className="mb-3 h-5 w-40 rounded bg-bg-alt" />
        <div className="mb-10 h-10 w-80 rounded bg-bg-alt" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="aspect-[4/3] bg-bg-alt" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-24 rounded bg-bg-alt" />
                <div className="h-5 w-full rounded bg-bg-alt" />
                <div className="h-4 w-3/4 rounded bg-bg-alt" />
                <div className="h-10 w-full rounded bg-bg-alt" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
