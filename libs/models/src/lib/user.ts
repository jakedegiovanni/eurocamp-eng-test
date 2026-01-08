import { z } from "zod";
import { AllResponseDto } from "./api";

export const UserV1DtoSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  email: z.string(),
});

export const UserV1CreateSchema = z.object({
  name: z.string(),
  email: z.string(),
});

export const AllUsersV1DtoSchema = AllResponseDto(UserV1DtoSchema);

export type UserV1Dto = z.infer<typeof UserV1DtoSchema>;
export type AllUsersV1Dto = z.infer<typeof AllUsersV1DtoSchema>;
export type UserV1CreateContract = z.infer<typeof UserV1CreateSchema>;
