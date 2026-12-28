export default function Loading() {
  return (
    <div className="bg-canvas" aria-busy="true" aria-live="polite">
      <div className="shell flex flex-col gap-6 py-16">
        <span className="sr-only">در حال بارگذاری…</span>
        <div className="h-3 w-24 animate-pulse rounded-full bg-mist" />
        <div className="h-8 w-2/3 animate-pulse rounded-xl bg-mist" />
        <div className="h-4 w-1/2 animate-pulse rounded-full bg-mist" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="card overflow-hidden">
              <div className="aspect-[4/3] animate-pulse bg-mist" />
              <div className="flex flex-col gap-3 p-5">
                <div className="h-3 w-20 animate-pulse rounded-full bg-mist" />
                <div className="h-4 w-3/4 animate-pulse rounded-full bg-mist" />
                <div className="h-3 w-full animate-pulse rounded-full bg-mist" />
                <div className="h-9 w-full animate-pulse rounded-xl bg-mist" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
