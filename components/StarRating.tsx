import { Star } from "lucide-react";

interface StarRatingProps {
  /** e.g. 5 or 4.5 */
  rating?: number;
  className?: string;
}

/** Accessible star rating — conveys the value to screen readers too. */
export default function StarRating({ rating = 5, className = "" }: StarRatingProps) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 ${className}`}
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className="h-4 w-4 fill-brand-500 text-brand-500"
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
