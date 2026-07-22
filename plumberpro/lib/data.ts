import type {
  Plumber,
  ServiceItem,
  PricingPlan,
  Testimonial,
  BlogPost,
} from "./types";

export const services: ServiceItem[] = [
  {
    id: "leak-repair",
    name: "Leak Repair",
    description: "Fast fixes for dripping faucets, pipes, and slab leaks.",
    icon: "Droplets",
    startingPrice: 89,
  },
  {
    id: "drain-cleaning",
    name: "Drain Cleaning",
    description: "Clear clogged drains and sewer lines with hydro-jetting.",
    icon: "Waves",
    startingPrice: 99,
  },
  {
    id: "water-heater",
    name: "Water Heater Install",
    description: "Tank and tankless water heater install or replacement.",
    icon: "Flame",
    startingPrice: 450,
  },
  {
    id: "pipe-repiping",
    name: "Pipe Repiping",
    description: "Whole-home repiping for aging or corroded plumbing.",
    icon: "Wrench",
    startingPrice: 2500,
  },
  {
    id: "toilet-repair",
    name: "Toilet Repair & Install",
    description: "Running toilets, clogs, and new fixture installation.",
    icon: "Bath",
    startingPrice: 120,
  },
  {
    id: "emergency",
    name: "Emergency Plumbing",
    description: "24/7 response for burst pipes and urgent flooding.",
    icon: "Siren",
    startingPrice: 149,
  },
  {
    id: "remodel",
    name: "Bathroom & Kitchen Remodel",
    description: "Full fixture and plumbing work for renovations.",
    icon: "Hammer",
    startingPrice: 800,
  },
  {
    id: "inspection",
    name: "Plumbing Inspection",
    description: "Camera inspections and preventive maintenance checks.",
    icon: "SearchCheck",
    startingPrice: 129,
  },
];

const firstNames = [
  "Mike",
  "Carlos",
  "James",
  "Sarah",
  "David",
  "Anthony",
  "Robert",
  "Maria",
  "Kevin",
  "Brian",
  "Luis",
  "Tom",
];
const lastNames = [
  "Reilly",
  "Martinez",
  "Whitfield",
  "Connolly",
  "Nguyen",
  "Russo",
  "Patterson",
  "Alvarez",
  "O'Brien",
  "Kowalski",
  "Diaz",
  "Fischer",
];
const cities: { city: string; state: string; zip: string }[] = [
  { city: "Austin", state: "TX", zip: "78701" },
  { city: "Denver", state: "CO", zip: "80202" },
  { city: "Phoenix", state: "AZ", zip: "85004" },
  { city: "Columbus", state: "OH", zip: "43215" },
  { city: "Raleigh", state: "NC", zip: "27601" },
  { city: "Tampa", state: "FL", zip: "33602" },
  { city: "Portland", state: "OR", zip: "97201" },
  { city: "Nashville", state: "TN", zip: "37201" },
  { city: "Sacramento", state: "CA", zip: "95814" },
  { city: "Atlanta", state: "GA", zip: "30301" },
  { city: "Charlotte", state: "NC", zip: "28202" },
  { city: "Salt Lake City", state: "UT", zip: "84101" },
];

function makeReviews(plumberIndex: number, count: number) {
  const comments = [
    "Showed up on time and fixed the leak in under an hour. Highly recommend.",
    "Professional, courteous, and explained everything clearly before starting.",
    "Fair pricing and great communication throughout the whole job.",
    "Solved a problem two other plumbers couldn't figure out. Excellent work.",
    "Quick response for an emergency call late at night. Lifesaver.",
    "Clean work, no mess left behind, and the price matched the quote.",
  ];
  return Array.from({ length: count }).map((_, i) => ({
    id: `r-${plumberIndex}-${i}`,
    author: `${firstNames[(plumberIndex + i) % firstNames.length]} ${lastNames[(plumberIndex + i * 2) % lastNames.length][0]}.`,
    avatarUrl: `https://i.pravatar.cc/100?img=${(plumberIndex * 3 + i) % 70}`,
    rating: [5, 5, 4, 5, 4, 5][i % 6],
    date: new Date(2026, 5 - i, 10 + i).toISOString(),
    comment: comments[(plumberIndex + i) % comments.length],
    service: services[(plumberIndex + i) % services.length].name,
  }));
}

export const plumbers: Plumber[] = Array.from({ length: 12 }).map((_, i) => {
  const first = firstNames[i % firstNames.length];
  const last = lastNames[i % lastNames.length];
  const loc = cities[i % cities.length];
  const rating = Number((4.5 + ((i * 7) % 5) / 10).toFixed(1));
  const reviewCount = 40 + i * 23;
  return {
    id: `plumber-${i + 1}`,
    slug: `${first.toLowerCase()}-${last.toLowerCase().replace(/[^a-z]/g, "")}-${i + 1}`,
    name: `${first} ${last}`,
    businessName: `${last} Plumbing ${["Co.", "Services", "& Sons", "Solutions"][i % 4]}`,
    photoUrl: `https://i.pravatar.cc/300?img=${(i + 12) % 70}`,
    coverPhotoUrl: `https://images.unsplash.com/photo-${
      [
        "1584622650111-993a426fbf0a",
        "1607472586893-edb57bdc0e39",
        "1581578731548-c64695cc6952",
        "1521791136064-7986c2920216",
      ][i % 4]
    }?q=80&w=1200&auto=format&fit=crop`,
    city: loc.city,
    state: loc.state,
    zip: loc.zip,
    rating,
    reviewCount,
    hourlyRate: 65 + (i % 5) * 10,
    yearsExperience: 4 + (i % 15),
    responseTime: ["Under 30 min", "Under 1 hour", "Same day", "Under 2 hours"][i % 4],
    available: i % 4 !== 3,
    verified: i % 3 !== 2,
    licensed: true,
    featured: i < 4,
    services: [
      services[i % services.length].name,
      services[(i + 1) % services.length].name,
      services[(i + 3) % services.length].name,
    ],
    bio: `${first} has spent ${4 + (i % 15)} years serving ${loc.city} and the surrounding area, specializing in residential and light commercial plumbing. Known for transparent pricing and clean, code-compliant work.`,
    licenseNumber: `PL-${loc.state}-${10234 + i * 17}`,
    serviceAreas: [loc.city, `${loc.city} Metro`, "Surrounding suburbs"],
    portfolio: Array.from({ length: 6 }).map((__, p) => ({
      imageUrl: `https://images.unsplash.com/photo-${
        [
          "1584622650111-993a426fbf0a",
          "1607472586893-edb57bdc0e39",
          "1581578731548-c64695cc6952",
          "1521791136064-7986c2920216",
          "1600566752355-35792bedcfea",
          "1585704032915-c3400ca199e7",
        ][(i + p) % 6]
      }?q=80&w=800&auto=format&fit=crop`,
      caption: [
        "Water heater replacement",
        "Kitchen repipe",
        "Bathroom remodel",
        "Emergency leak repair",
        "Drain hydro-jetting",
        "Fixture installation",
      ][(i + p) % 6],
    })),
    reviews: makeReviews(i, 6),
  };
});

export const featuredPlumbers = plumbers.filter((p) => p.featured);

export const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    billingPeriod: "month",
    description: "Get listed and start receiving your first leads.",
    features: [
      "Basic business profile",
      "Up to 3 customer leads / month",
      "Standard search placement",
      "Customer reviews",
    ],
    cta: "Get started free",
  },
  {
    id: "starter",
    name: "Starter",
    price: 29,
    billingPeriod: "month",
    description: "For solo plumbers ready to grow their bookings.",
    features: [
      "Everything in Free",
      "Up to 20 customer leads / month",
      "Verified badge",
      "Photo portfolio (10 images)",
      "Email support",
    ],
    cta: "Start free trial",
  },
  {
    id: "pro",
    name: "Pro",
    price: 79,
    billingPeriod: "month",
    description: "For growing crews who want priority visibility.",
    features: [
      "Everything in Starter",
      "Unlimited customer leads",
      "Priority search placement",
      "Featured badge rotation",
      "Photo portfolio (unlimited)",
      "Booking calendar sync",
      "Priority phone support",
    ],
    highlighted: true,
    cta: "Start free trial",
  },
  {
    id: "premium",
    name: "Premium",
    price: 149,
    billingPeriod: "month",
    description: "For multi-crew shops that want top-of-market reach.",
    features: [
      "Everything in Pro",
      "Top-of-page featured placement",
      "Multi-technician team profiles",
      "Advanced analytics dashboard",
      "Dedicated account manager",
      "Custom service area targeting",
    ],
    cta: "Talk to sales",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Jennifer Alvarez",
    role: "Homeowner, Austin TX",
    avatarUrl: "https://i.pravatar.cc/100?img=47",
    quote:
      "I found a licensed plumber in ten minutes and he was at my door the same afternoon. PlumberPro took all the guesswork out of a stressful leak.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Marcus Webb",
    role: "Homeowner, Denver CO",
    avatarUrl: "https://i.pravatar.cc/100?img=15",
    quote:
      "The upfront pricing and verified reviews made it easy to compare three plumbers before booking. No more cold calling around town.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Priya Shah",
    role: "Homeowner, Raleigh NC",
    avatarUrl: "https://i.pravatar.cc/100?img=32",
    quote:
      "Booked a water heater install through the site and the whole process, from quote to scheduling, took less than five minutes.",
    rating: 4,
  },
  {
    id: "t4",
    name: "Derek Holt",
    role: "Property Manager, Tampa FL",
    avatarUrl: "https://i.pravatar.cc/100?img=60",
    quote:
      "I manage twelve rental units and PlumberPro is now my go-to for finding available, licensed plumbers on short notice.",
    rating: 5,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    slug: "signs-you-need-a-water-heater-replacement",
    title: "7 Signs You Need a Water Heater Replacement",
    excerpt:
      "From rusty water to strange noises, here's how to know when repair isn't enough and it's time for a new unit.",
    content:
      "A water heater nearing the end of its life will often give warning signs before it fails completely. Rusty or discolored water, rumbling or popping sounds from the tank, moisture pooling at the base, and inconsistent temperatures are all signals worth taking seriously. Most tank units last 8 to 12 years, so age alone is a good reason to schedule an inspection. A licensed plumber can test the anode rod, check for sediment buildup, and tell you whether a repair will hold or whether replacement is the safer long-term choice.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop",
    author: "PlumberPro Editorial",
    date: "2026-06-02",
    category: "Home Maintenance",
    readMinutes: 4,
  },
  {
    id: "b2",
    slug: "how-much-should-a-drain-cleaning-cost",
    title: "How Much Should Drain Cleaning Actually Cost?",
    excerpt:
      "A breakdown of typical drain cleaning prices across the US and what factors make a job more expensive.",
    content:
      "Drain cleaning costs vary widely depending on the severity of the clog and the method required. A simple snake job for a single fixture typically runs less than a hydro-jetting service for a main sewer line. Location, pipe accessibility, and whether a camera inspection is needed all affect the final price. Getting a written estimate before work begins, and confirming whether it is flat-rate or hourly, helps avoid surprises on the final bill.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?q=80&w=1200&auto=format&fit=crop",
    author: "PlumberPro Editorial",
    date: "2026-05-18",
    category: "Pricing Guides",
    readMinutes: 5,
  },
  {
    id: "b3",
    slug: "questions-to-ask-before-hiring-a-plumber",
    title: "10 Questions to Ask Before Hiring a Plumber",
    excerpt:
      "Protect yourself from unlicensed work and surprise fees with this pre-hire checklist.",
    content:
      "Before any plumber starts work in your home, it pays to ask a few direct questions: are they licensed and insured in your state, will the estimate be in writing, who handles cleanup, and what warranty covers the labor. Asking about typical response times for emergencies and how billing works for parts versus labor can also prevent misunderstandings later. A reputable plumber will answer all of these without hesitation.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop",
    author: "PlumberPro Editorial",
    date: "2026-04-30",
    category: "Hiring Tips",
    readMinutes: 6,
  },
  {
    id: "b4",
    slug: "preventing-frozen-pipes-this-winter",
    title: "Preventing Frozen Pipes This Winter",
    excerpt:
      "Simple, low-cost steps that dramatically reduce the risk of a burst pipe during a cold snap.",
    content:
      "Frozen pipes are one of the most common causes of emergency plumbing calls in winter. Insulating exposed pipes in crawl spaces and garages, letting faucets drip slightly during a hard freeze, and keeping cabinet doors open so warm air reaches under-sink piping all help. If a pipe does freeze, shutting off the main water supply before it bursts can prevent significant water damage while you wait for a plumber.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
    author: "PlumberPro Editorial",
    date: "2026-01-08",
    category: "Seasonal Tips",
    readMinutes: 4,
  },
];

export function getPlumberBySlug(slug: string) {
  return plumbers.find((p) => p.slug === slug);
}

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((b) => b.slug === slug);
}
