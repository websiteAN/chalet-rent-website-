import type { Chalet } from "@/types/chalet";

export const chalets: Chalet[] = [
  {
    id: "chalet-1",
    slug: "cedar-view-chalet",
    name: "Cedar View Chalet",
    location: "Alpine Ridge, Swiss Alps",
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    pricePerNight: 395,
    rating: 4.9,
    reviewCount: 127,
    image: "/images/hero.png",
    featured: true,
    badge: "Most Popular",
    description:
      "A stunning cedar-clad chalet with floor-to-ceiling windows revealing breathtaking alpine panoramas.",
  },
  {
    id: "chalet-2",
    slug: "sunset-mountain-villa",
    name: "Sunset Mountain Villa",
    location: "Peak Summit, Chamonix",
    guests: 10,
    bedrooms: 5,
    bathrooms: 4,
    pricePerNight: 520,
    rating: 4.8,
    reviewCount: 89,
    image: "/images/interior.png",
    featured: true,
    badge: "Luxury Stay",
    description:
      "Experience golden-hour sunsets from your private terrace in this exceptional five-bedroom mountain estate.",
  },
  {
    id: "chalet-3",
    slug: "pine-luxury-chalet",
    name: "Pine Luxury Chalet",
    location: "Forest Reserve, Grindelwald",
    guests: 12,
    bedrooms: 6,
    bathrooms: 5,
    pricePerNight: 680,
    rating: 5.0,
    reviewCount: 64,
    image: "/images/pool.png",
    featured: true,
    badge: "Exclusive",
    description:
      "Nestled among ancient pines with a heated infinity pool and private chef service upon request.",
  },
];

export const featuredChalets = chalets.filter((c) => c.featured);
