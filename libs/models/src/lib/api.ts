import { z } from "zod";

export const AllResponseDto = <Item extends z.ZodType>(schema: Item) => z.object({data: z.array(schema)})
