export type Amenity = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export const amenities: Amenity[] = [
  {
    id: "pool",
    name: "Private Swimming Pool",
    description: "Heated infinity pool with breathtaking mountain views.",
    icon: "pool",
  },
  {
    id: "bbq",
    name: "BBQ & Outdoor Dining",
    description: "Premium outdoor kitchen with stone terrace and fire pit.",
    icon: "bbq",
  },
  {
    id: "terrace",
    name: "Mountain View Terrace",
    description: "Panoramic observation deck for every season.",
    icon: "terrace",
  },
  {
    id: "fireplace",
    name: "Cozy Fireplace",
    description: "Traditional stone hearths for warm alpine evenings.",
    icon: "fireplace",
  },
  {
    id: "kitchen",
    name: "Modern Kitchen",
    description: "Fully equipped with premium professional appliances.",
    icon: "kitchen",
  },
  {
    id: "wifi",
    name: "Fast Wi-Fi",
    description: "High-speed fibre connectivity throughout the property.",
    icon: "wifi",
  },
  {
    id: "parking",
    name: "Secure Parking",
    description: "Private heated garage for all guest vehicles.",
    icon: "parking",
  },
  {
    id: "support",
    name: "24/7 Support",
    description: "Dedicated concierge available around the clock.",
    icon: "support",
  },
];
