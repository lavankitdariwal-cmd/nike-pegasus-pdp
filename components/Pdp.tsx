"use client";

import { useEffect, useRef, useState } from "react";
import PdpSkeleton from "./PdpSkeleton";
import {
  product,
  salePrice,
  sizes,
  reviewSummary,
  reviews,
  specTabs,
  colors,
} from "@/data/product";

const MIN_SKELETON_MS = 800;

function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve(); // never block the page on a broken image
    img.src = src;
  });
}

const fmt = (n: number) => `$${n.toFixed(2)}`;

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
      <path
        d="M10 1.8l2.4 5.2 5.7.6-4.3 3.8 1.2 5.6L10 14l-5 3 1.2-5.6L1.9 7.6l5.7-.6z"
        fill={filled ? "#111" : "none"}
        stroke="#111"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex" role="img" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} filled={i <= Math.round(value)} />
      ))}
    </span>
  );
}

function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);

  const goToReviews = () =>
    document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative h-[min(65svh,560px)] min-h-[420px] bg-[#f1f1f1]">
      <div
        key={images[0]}
        className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto"
        onScroll={(e) => {
          const el = e.currentTarget;
          setIndex(Math.round(el.scrollLeft / el.clientWidth));
        }}
      >
        {images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            data-testid={i === 0 ? "main-photo" : undefined}
            fetchPriority={i === 0 ? "high" : undefined}
            width={1}
            height={1}
            src={src}
            alt={`${alt}, view ${i + 1}`}
            className="h-full w-full shrink-0 snap-center bg-[#f1f1f1] object-contain"
          />
        ))}
      </div>

      {/* Review indicator sits on the images, visible without scrolling */}
      <button
        type="button"
        onClick={goToReviews}
        className="absolute bottom-4 left-4 flex h-8 items-center gap-2 rounded-full bg-white px-3 font-semibold shadow-sm"
        aria-label={`Rated ${reviewSummary.rating} from ${reviewSummary.count} reviews. Go to reviews`}
      >
        <Star filled />
        {reviewSummary.rating}
        <span className="font-normal text-neutral-500">({reviewSummary.count})</span>
      </button>

      {images.length > 1 && (
      <div className="absolute bottom-5 right-4 flex gap-1.5" aria-hidden>
        {images.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 rounded-full ${i === index ? "bg-black" : "bg-black/25"}`}
          />
        ))}
      </div>
      )}
    </section>
  );
}

function ColorPicker({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const current = colors.find((c) => c.id === selectedId)!;
  return (
    <section className="px-4 pt-8">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="font-semibold">Select color</h2>
        <span className="text-neutral-500">{current.name}</span>
      </div>
      <div className="flex gap-2" role="radiogroup" aria-label="Color">
        {colors.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={c.id === selectedId}
            aria-label={c.name}
            onClick={() => onSelect(c.id)}
            className={`h-14 w-14 overflow-hidden rounded-xl border bg-[#f1f1f1] p-1 ${
              c.id === selectedId ? "border-black ring-1 ring-black" : "border-neutral-300"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.images[0]} alt="" className="h-full w-full object-contain" />
          </button>
        ))}
      </div>
    </section>
  );
}

function SizeGrid({
  selected,
  onSelect,
  error,
}: {
  selected: string | null;
  onSelect: (sku: string) => void;
  error: boolean;
}) {
  const [gender, setGender] = useState<"men" | "women">("men");
  return (
    <section id="sizes" className="scroll-mt-4 px-4 pt-8">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="font-semibold">Select size</h2>
        <span className="text-neutral-500">US sizes</span>
      </div>
      <div role="group" aria-label="Size type" className="mb-3 flex gap-2">
        {(["men", "women"] as const).map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={gender === g}
            onClick={() => setGender(g)}
            className={`h-9 rounded-full border px-4 ${
              gender === g
                ? "border-neutral-100 bg-neutral-100 font-semibold"
                : "border-neutral-300 bg-white"
            }`}
          >
            {g === "men" ? "Men's" : "Women's"}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert" className="mb-3 font-semibold">
          Please select a size.
        </p>
      )}
      <div data-testid="size-grid" className="grid grid-cols-4 gap-2" role="radiogroup" aria-label={`${gender === "men" ? "Men's" : "Women's"} size`}>
        {sizes.map((s) => {
          const isSelected = selected === s.sku;
          return (
            <button
              key={s.sku}
              type="button"
              role="radio"
              data-testid={s.inStock ? "size-button" : "size-button-sold-out"}
              aria-checked={isSelected}
              aria-disabled={!s.inStock}
              disabled={!s.inStock}
              onClick={() => onSelect(s.sku)}
              className={`relative flex h-11 flex-col items-center justify-center overflow-hidden rounded-full border bg-white ${
                !s.inStock
                  ? "border-neutral-200 text-neutral-400"
                  : isSelected
                    ? "border-black text-black ring-1 ring-black"
                    : "border-neutral-300 text-black active:border-black"
              }`}
            >
              <span>{gender === "men" ? s.sizeMen : s.sizeWomen}</span>
              {s.inStock && s.status === "low_stock" && (
                <span className="text-[9px] leading-3 text-red-600">Only few left</span>
              )}
              {!s.inStock && (
                <>
                  <span className="sr-only">Sold out</span>
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                    viewBox="0 0 100 100"
                    aria-hidden
                  >
                    <line x1="0" y1="0" x2="100" y2="100" stroke="#d4d4d4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                    <line x1="100" y1="0" x2="0" y2="100" stroke="#d4d4d4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  </svg>
                </>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function TechSpecs() {
  const [active, setActive] = useState(specTabs[0].id);
  const tab = specTabs.find((t) => t.id === active)!;
  return (
    <section className="px-4 pt-10">
      <h2 className="mb-3 font-semibold">Tech specs</h2>
      <div role="tablist" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {specTabs.map((t) => (
          <button
            key={t.id}
            id={`spec-tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={t.id === active}
            aria-controls="spec-panel"
            onClick={() => setActive(t.id)}
            className={`h-9 shrink-0 rounded-full border px-4 ${
              t.id === active
                ? "border-neutral-100 bg-neutral-100 font-semibold"
                : "border-neutral-300 bg-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div id="spec-panel" role="tabpanel" aria-labelledby={`spec-tab-${tab.id}`} className="mt-4">
        <ul className="list-disc space-y-2 pl-5">
          {tab.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-4 px-4 pt-10">
      <h2 className="mb-1 font-semibold">Reviews</h2>
      <p className="mb-4 flex items-center gap-2">
        <Stars value={reviewSummary.rating} />
        <span className="font-semibold">{reviewSummary.rating}</span>
        <span className="text-neutral-500">{reviewSummary.count} reviews</span>
      </p>
      <ul className="divide-y divide-neutral-200 border-t border-neutral-200">
        {reviews.map((r) => (
          <li key={r.id} className="py-4">
            <Stars value={r.rating} />
            <p className="mt-1 font-semibold">{r.title}</p>
            <p className="mt-1 text-neutral-700">{r.body}</p>
            <p className="mt-2 text-neutral-500">
              {r.name} · {r.date}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Pdp() {
  const [selected, setSelected] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [colorId, setColorId] = useState(colors[0].id);
  const color = colors.find((c) => c.id === colorId)!;
  const [ready, setReady] = useState(false);

  // Show the skeleton until every image and the fonts have loaded.
  useEffect(() => {
    let cancelled = false;
    const allImages = colors.flatMap((c) => c.images);
    Promise.all([
      ...allImages.map(preloadImage),
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((r) => setTimeout(r, MIN_SKELETON_MS)),
    ]).then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const addToBag = () => {
    if (!selected) {
      setSizeError(true);
      document.getElementById("sizes")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 2000);
  };

  if (!ready) return <PdpSkeleton />;

  return (
    <main className="mx-auto min-h-svh w-full min-w-[375px] max-w-[430px] bg-white pb-28 shadow-sm">
      <Gallery images={color.images} alt={`${product.name} ${color.name}`} />

      <section className="px-4 pt-6">
        <h1 className="h-7 text-xl font-semibold leading-7">{product.name}</h1>
        <p className="h-5 text-neutral-500">{color.name}</p>
        <div className="mt-3 flex h-7 items-center gap-2">
          <span data-testid="price" className="text-xl font-semibold leading-7">{fmt(salePrice)}</span>
          <span className="text-neutral-500 line-through">{fmt(product.price)}</span>
          <span className="rounded-full bg-green-100 px-2 font-semibold text-green-800">
            {product.offerPercent}% off
          </span>
        </div>
      </section>

      <ColorPicker selectedId={colorId} onSelect={setColorId} />
      <SizeGrid
        selected={selected}
        error={sizeError && !selected}
        onSelect={(sku) => {
          setSelected(sku);
          setSizeError(false);
        }}
      />
      <TechSpecs />
      <Reviews />

      {/* Sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-10 mx-auto w-full min-w-[375px] max-w-[430px] border-t border-neutral-200 bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
        <p className="h-5 text-center font-semibold" aria-live="polite">
          {added ? "Added to bag" : ""}
        </p>
        <div className="mt-1 flex gap-2">
          <button
            type="button"
            aria-pressed={saved}
            onClick={() => setSaved((v) => !v)}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-black bg-white font-semibold active:bg-neutral-100"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
              <path
                d="M12 20.5s-7.5-4.6-9-9.4C2 8 3.8 5.5 6.6 5.5c1.9 0 3.5 1 5.4 3 1.9-2 3.5-3 5.4-3 2.8 0 4.6 2.5 3.6 5.6-1.5 4.8-9 9.4-9 9.4z"
                fill={saved ? "#111" : "none"}
                stroke="#111"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            {saved ? "Saved" : "Save for later"}
          </button>
          <button
            type="button"
            onClick={addToBag}
            className="h-12 flex-1 rounded-full bg-black font-semibold text-white active:bg-neutral-800"
          >
            Add to bag
          </button>
        </div>
      </div>
    </main>
  );
}
