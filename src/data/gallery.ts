export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  label: string;
  span?: "tall" | "wide" | "normal";
};

export const gallery: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/hero.png",
    alt: "Luxury chalet exterior at sunset",
    label: "Exterior",
    span: "tall",
  },
  {
    id: "g2",
    src: "/images/interior.png",
    alt: "Luxury chalet living room with wooden beams",
    label: "Living Room",
    span: "wide",
  },
  {
    id: "g3",
    src: "/images/bedroom.png",
    alt: "Cozy chalet bedroom with mountain views",
    label: "Bedroom",
    span: "normal",
  },
  {
    id: "g4",
    src: "/images/pool.png",
    alt: "Private outdoor pool and BBQ terrace",
    label: "Pool & Terrace",
    span: "tall",
  },
  {
    id: "g5",
    src: "/images/hero.png",
    alt: "Alpine chalet terrace view",
    label: "Terrace View",
    span: "normal",
  },
];
