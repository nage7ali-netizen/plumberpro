import { Star } from "lucide-react";
import { cn, formatCount } from "@/lib/utils";

interface RatingStarsProps {
  rating: number; // 0-5, supports decimals for partial fill
  count?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
};

export function RatingStars({ rating, count, size = "md", className }: RatingStarsProps) {
  const clamped = Math.max(0, Math.min(5, rating));

  return (
    <div className={cn("flex items-center gap-1.5", className)} role="img" aria-label={`Rated ${clamped} out of 5 stars`}>
      <div className="relative flex">
        {/* Empty stars (background layer) */}
        <div className="flex text-line" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={sizeMap[size]} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        {/* Filled stars (clipped overlay for partial fill) */}
        <div
          className="absolute inset-0 flex overflow-hidden text-accent"
          style={{ width: `${(clamped / 5) * 100}%` }}
          aria-hidden="true"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={sizeMap[size]} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
      </div>
      <span className="text-sm font-semibold text-ink">{clamped.toFixed(1)}</span>
      {typeof count === "number" && (
        <span className="text-sm text-ink-soft">({formatCount(count)})</span>
      )}
    </div>
  );
}
