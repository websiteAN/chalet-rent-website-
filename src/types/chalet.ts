export type Chalet = {
  id: string;
  slug: string;
  name: string;
  location: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  image: string;
  featured: boolean;
  badge?: string;
  description?: string;
};
