import { z } from "zod";
import { AllResponseDto } from "./api";

export const BookingV1DtoSchema = z.object({
  id: z.string().optional(),
  comments: z.string().optional(),
  user: z.string(),
  parc: z.string(),
  bookingdate: z.string(),
});

export const BookingV1CreateSchema = z.object({
  comments: z.string().optional(),
  user: z.string(),
  parc: z.string(),
  bookingdate: z.string(),
});

export const AllBookingsV1DtoSchema = AllResponseDto(BookingV1DtoSchema);

export type BookingV1Dto = z.infer<typeof BookingV1DtoSchema>;
export type AllBookingsV1Dto = z.infer<typeof AllBookingsV1DtoSchema>;
export type BookingV1CreateContract = z.infer<typeof BookingV1CreateSchema>;
