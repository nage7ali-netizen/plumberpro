import Image from "next/image";
import Link from "next/link";
import { MapPin, Zap } from "lucide-react";
import type { Plumber } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/RatingStars";
import { formatPrice } from "@/lib/utils";

interface PlumberCardProps {
  plumber: Plumber;
  priority?: boolean;
}

export function PlumberCard({ plumber, priority = false }: PlumberCardProps) {
  return (
    <Card hover className="group overflow-hidden p-0">
      <Link href={`/plumber/${plumber.slug}`} className="block" aria-label={`View profile for ${plumber.name}`}>
        <div className="relative h-40 w-full overflow-hidden">
          <Image
            src={plumber.coverPhotoUrl}
            alt={`${plumber.businessName} recent job site`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {plumber.featured && <Badge variant="featured" />}
            {plumber.verified && <Badge variant="verified" />}
          </div>
          {plumber.available && (
            <div className="absolute right-3 top-3">
              <Badge variant="available" className="bg-white/90 backdrop-blur-sm" />
            </div>
          )}
        </div>

        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <div className="relative size-14 shrink-0 -mt-10 overflow-hidden rounded-full ring-4 ring-white">
              <Image
                src={plumber.photoUrl}
                alt={plumber.name}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1 pt-1">
              <h3 className="truncate text-base font-bold text-ink">{plumber.businessName}</h3>
              <p className="flex items-center gap-1 text-xs text-ink-soft">
                <MapPin className="size-3" />
                {plumber.city}, {plumber.state}
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <RatingStars rating={plumber.rating} count={plumber.reviewCount} size="sm" />
            {plumber.licensed && <Badge variant="licensed" />}
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {plumber.services.slice(0, 2).map((s) => (
              <span key={s} className="rounded-pill bg-bg px-2.5 py-1 text-xs font-medium text-ink-soft ring-1 ring-line">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
            <div>
              <span className="text-lg font-extrabold text-ink">{formatPrice(plumber.hourlyRate)}</span>
              <span className="text-xs text-ink-soft">/hr</span>
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-success-dark">
              <Zap className="size-3.5" />
              {plumber.responseTime}
            </span>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
