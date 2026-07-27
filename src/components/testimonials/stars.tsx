export function Stars({ rating = 5, size = 12 }: { rating?: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={i < rating ? "var(--color-amber)" : "transparent"}
          stroke={i < rating ? "var(--color-amber)" : "rgba(255,255,255,0.2)"}
          strokeWidth="1.5"
        >
          <path d="M12 2l3 6.5 7 1-5 4.8 1.2 7L12 18l-6.2 3.3L7 14.3 2 9.5l7-1z" />
        </svg>
      ))}
    </div>
  );
}
