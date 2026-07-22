import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, Clock3, Award, ShieldCheck } from "lucide-react";
import { plumbers, getPlumberBySlug } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/RatingStars";
import { BookingForm } from "@/components/BookingForm";
import { FadeIn } from "@/components/FadeIn";
import { formatPrice } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return plumbers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const plumber = getPlumberBySlug(slug);
  if (!plumber) return { title: "Plumber not found" };

  const title = `${plumber.businessName} — Licensed Plumber in ${plumber.city}, ${plumber.state}`;
  const description = `${plumber.businessName} has a ${plumber.rating} star rating across ${plumber.reviewCount} reviews. Book ${plumber.name.split(" ")[0]} for ${plumber.services.join(", ")} in ${plumber.city}, ${plumber.state}.`;

  return {
    title,
    description,
    alternates: { canonical: `/plumber/${plumber.slug}` },
    openGraph: {
      title,
      description,
      images: [{ url: plumber.coverPhotoUrl, width: 1200, height: 630, alt: plumber.businessName }],
    },
  };
}

export default async function PlumberProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const plumber = getPlumberBySlug(slug);
  if (!plumber) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: plumber.businessName,
    image: plumber.photoUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: plumber.city,
      addressRegion: plumber.state,
      postalCode: plumber.zip,
      addressCountry: "US",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: plumber.rating,
      reviewCount: plumber.reviewCount,
    },
    review: plumber.reviews.slice(0, 5).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      datePublished: r.date.slice(0, 10),
      reviewBody: r.comment,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    })),
    priceRange: `$${plumber.hourlyRate}/hr`,
  };

  return (
    <div className="bg-bg">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Cover */}
      <div className="relative h-56 w-full overflow-hidden sm:h-72">
        <Image
          src={plumber.coverPhotoUrl}
          alt={`${plumber.businessName} job site`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-16 flex flex-col gap-6 sm:-mt-20 sm:flex-row sm:items-end sm:gap-8">
          <div className="relative size-28 shrink-0 overflow-hidden rounded-2xl ring-4 ring-white shadow-lift sm:size-36">
            <Image src={plumber.photoUrl} alt={plumber.name} fill sizes="144px" className="object-cover" />
          </div>
          <div className="flex-1 pb-1">
            <div className="flex flex-wrap items-center gap-2">
              {plumber.featured && <Badge variant="featured" />}
              {plumber.verified && <Badge variant="verified" />}
              {plumber.licensed && <Badge variant="licensed" />}
              {plumber.available && <Badge variant="available" />}
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {plumber.businessName}
            </h1>
            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
              <span className="flex items-center gap-1">
                <MapPin className="size-4" /> {plumber.city}, {plumber.state}
              </span>
              <span className="flex items-center gap-1">
                <Clock3 className="size-4" /> {plumber.responseTime}
              </span>
              <span className="flex items-center gap-1">
                <Award className="size-4" /> {plumber.yearsExperience} yrs experience
              </span>
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 pb-20 lg:grid-cols-[1fr_360px]">
          <div className="space-y-10">
            <FadeIn>
              <RatingStars rating={plumber.rating} count={plumber.reviewCount} size="lg" />
              <p className="mt-4 max-w-2xl text-ink-soft">{plumber.bio}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
                <ShieldCheck className="size-4 text-success-dark" />
                License #{plumber.licenseNumber}
              </div>
            </FadeIn>

            <FadeIn>
              <h2 className="text-lg font-bold text-ink">Services offered</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {plumber.services.map((s) => (
                  <span key={s} className="rounded-pill bg-white px-3 py-1.5 text-sm font-medium text-ink-soft ring-1 ring-line">
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-ink-soft">
                Hourly rate starting at <span className="font-bold text-ink">{formatPrice(plumber.hourlyRate)}/hr</span> —
                serving {plumber.serviceAreas.join(", ")}.
              </p>
            </FadeIn>

            <FadeIn>
              <h2 className="text-lg font-bold text-ink">Recent work</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {plumber.portfolio.map((item, i) => (
                  <figure key={i} className="group relative aspect-square overflow-hidden rounded-xl">
                    <Image
                      src={item.imageUrl}
                      alt={item.caption}
                      fill
                      sizes="(max-width: 640px) 50vw, 240px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-2 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </FadeIn>

            <FadeIn>
              <h2 className="text-lg font-bold text-ink">
                Reviews <span className="text-ink-soft">({plumber.reviewCount})</span>
              </h2>
              <div className="mt-4 space-y-5">
                {plumber.reviews.map((review) => (
                  <div key={review.id} className="rounded-card border border-line bg-white p-5 shadow-soft">
                    <div className="flex items-center gap-3">
                      <div className="relative size-10 overflow-hidden rounded-full">
                        <Image src={review.avatarUrl} alt={review.author} fill sizes="40px" className="object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-ink">{review.author}</p>
                        <p className="text-xs text-ink-soft">{review.service}</p>
                      </div>
                      <span className="ml-auto text-xs text-ink-soft">
                        {new Date(review.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                      </span>
                    </div>
                    <RatingStars rating={review.rating} size="sm" className="mt-3" />
                    <p className="mt-2 text-sm text-ink-soft">{review.comment}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="lg:sticky lg:top-24 lg:h-fit">
            <BookingForm plumber={plumber} />
          </div>
        </div>
      </div>
    </div>
  );
}
