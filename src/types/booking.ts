export type Booking = {
  id: string;
  chaletSlug: string;
  arrivalDate: string;
  departureDate: string;
  guests: number;
  name: string;
  email: string;
  status: "pending" | "confirmed" | "cancelled";
};
