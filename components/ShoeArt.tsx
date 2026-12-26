// Placeholder artwork until real product photos are available.
export default function ShoeArt({ tone, flip = false }: { tone: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      role="img"
      aria-label="Nike Pegasus 43 placeholder image"
    >
      <rect width="400" height="300" fill={tone} />
      <ellipse cx="206" cy="246" rx="160" ry="10" fill="#000" opacity="0.1" />
      <path d="M40 208 Q40 236 72 238 L338 238 Q372 236 372 212 L372 198 L40 198 Z" fill="#f2f2f2" />
      <path d="M40 220 L372 220" stroke="#111" strokeWidth="6" />
      <path
        d="M48 198 L48 150 Q50 120 82 112 L128 100 Q158 96 174 80 L198 62 Q214 52 234 60 L264 90 Q292 120 332 135 Q372 150 372 198 Z"
        fill="#111"
      />
      <path d="M200 66 L248 112 M178 82 L222 128 M156 98 L196 140" stroke="#d7ff3a" strokeWidth="6" strokeLinecap="round" />
      <path d="M60 186 Q120 150 210 160 Q300 168 364 186" stroke="#d7ff3a" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
