import { z } from "zod";

export const bookingSchema = z.object({
  chaletSlug: z.string().min(1),
  arrivalDate: z.string().min(1),
  departureDate: z.string().min(1),
  guests: z.coerce.number().int().positive(),
  name: z.string().min(2),
  email: z.email(),
});

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  message: z.string().min(10),
});
