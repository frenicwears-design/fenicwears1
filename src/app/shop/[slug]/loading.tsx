export default function ProductLoading() {
  return (
    <main className="section-shell bottom-safe pt-24">
      <div className="space-y-5">
        <div className="aspect-[0.78] animate-pulse rounded-[1.75rem] bg-white/8" />
        <div className="rounded-[1.75rem] border border-white/8 bg-[#121212] p-5">
          <div className="h-3 w-20 animate-pulse rounded-full bg-white/8" />
          <div className="mt-3 h-9 w-44 animate-pulse rounded-full bg-white/8" />
          <div className="mt-3 h-5 w-24 animate-pulse rounded-full bg-white/8" />
          <div className="mt-6 grid grid-cols-4 gap-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-12 animate-pulse rounded-2xl bg-white/8"
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
