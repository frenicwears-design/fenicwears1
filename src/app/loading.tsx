export default function Loading() {
  return (
    <main className="section-shell bottom-safe pt-24">
      <div className="grid gap-4">
        <div className="h-7 w-28 animate-pulse rounded-full bg-white/8" />
        <div className="h-12 w-56 animate-pulse rounded-2xl bg-white/8" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="rounded-[1.5rem] border border-white/8 bg-[#121212] p-2.5"
            >
              <div className="aspect-[0.78] animate-pulse rounded-[1.35rem] bg-white/7" />
              <div className="mt-3 h-3 w-16 animate-pulse rounded-full bg-white/7" />
              <div className="mt-2 h-5 w-24 animate-pulse rounded-full bg-white/7" />
              <div className="mt-3 h-4 w-20 animate-pulse rounded-full bg-white/7" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
