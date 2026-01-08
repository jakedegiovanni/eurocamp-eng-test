import { z } from "zod";
import { AllResponseDto } from "./api";

export const ParcV1DtoSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string(),
});

export const ParcV1CreateSchema = z.object({
  name: z.string(),
  description: z.string(),
});

export const AllParcsV1DtoSchema = AllResponseDto(ParcV1DtoSchema);

export type ParcV1Dto = z.infer<typeof ParcV1DtoSchema>;
export type AllParcsV1Dto = z.infer<typeof AllParcsV1DtoSchema>;
export type ParcV1CreateContract = z.infer<typeof ParcV1CreateSchema>;
