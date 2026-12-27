const bar = "animate-pulse rounded-full bg-neutral-200";
const block = "animate-pulse bg-neutral-200";

export default function PdpSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading product"
      className="mx-auto min-h-svh w-full min-w-[375px] max-w-[430px] bg-white pb-28 shadow-sm"
    >
      <span className="sr-only">Loading</span>

      {/* Images + review badge */}
      <div className={`relative h-[min(65svh,560px)] min-h-[420px] ${block}`}>
        <div className="absolute bottom-4 left-4 h-8 w-24 rounded-full bg-neutral-300/70" />
        <div className="absolute bottom-5 right-4 h-1.5 w-16 rounded-full bg-neutral-300/70" />
      </div>

      {/* Name, color name, price + offer */}
      <div className="px-4 pt-6">
        <div className="flex h-7 items-center"><div className={`h-5 w-3/5 ${bar}`} /></div>
        <div className="flex h-5 items-center"><div className={`h-4 w-1/4 ${bar}`} /></div>
        <div className="mt-3 flex h-7 items-center gap-2">
          <div className={`h-5 w-16 ${bar}`} />
          <div className={`h-5 w-14 ${bar}`} />
          <div className={`h-5 w-16 ${bar}`} />
        </div>
      </div>

      {/* Select color */}
      <div className="px-4 pt-8">
        <div className="mb-3 flex justify-between">
          <div className={`h-5 w-24 ${bar}`} />
          <div className={`h-5 w-20 ${bar}`} />
        </div>
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`h-14 w-14 rounded-xl ${block}`} />
          ))}
        </div>
      </div>

      {/* Select size */}
      <div className="px-4 pt-8">
        <div className="mb-3 flex justify-between">
          <div className={`h-5 w-24 ${bar}`} />
          <div className={`h-5 w-32 ${bar}`} />
        </div>
        {/* Men's / Women's toggle row: same height as the real page */}
        <div className="mb-3 flex gap-2">
          <div className={`h-9 w-20 ${bar}`} />
          <div className={`h-9 w-24 ${bar}`} />
        </div>
        <div data-testid="size-grid" className="grid grid-cols-4 gap-2">
          {Array.from({ length: 26 }).map((_, i) => (
            <div key={i} className={`h-11 ${bar}`} />
          ))}
        </div>
      </div>

      {/* Tech specs */}
      <div className="px-4 pt-10">
        <div className={`mb-3 h-5 w-24 ${bar}`} />
        <div className="flex gap-2 overflow-hidden">
          {[20, 24, 28, 28].map((w, i) => (
            <div key={i} className={`h-9 shrink-0 ${bar}`} style={{ width: `${w * 4}px` }} />
          ))}
        </div>
        <div className="mt-4 space-y-3">
          {[90, 75, 85, 60].map((w, i) => (
            <div key={i} className={`h-4 ${bar}`} style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="px-4 pt-10">
        <div className={`mb-3 h-5 w-20 ${bar}`} />
        <div className={`mb-4 h-5 w-48 ${bar}`} />
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-2 border-t border-neutral-100 py-4">
            <div className={`h-4 w-24 ${bar}`} />
            <div className={`h-5 w-2/3 ${bar}`} />
            <div className={`h-4 w-full ${bar}`} />
            <div className={`h-4 w-1/2 ${bar}`} />
          </div>
        ))}
      </div>

      {/* Sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-10 mx-auto w-full min-w-[375px] max-w-[430px] border-t border-neutral-200 bg-white px-4 pb-4 pt-3">
        <div className="mt-6 flex gap-2">
          <div className={`h-12 flex-1 ${bar}`} />
          <div className={`h-12 flex-1 ${bar}`} />
        </div>
      </div>
    </div>
  );
}
