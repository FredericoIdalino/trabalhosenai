import { z } from 'zod';

export const UpdateProductDTO = z.object({
  name: z.string().min(2).optional(),
  description: z.string().optional(),
  price: z.number().positive().optional(),
  clienteId: z.string().uuid().optional(),
});

export type UpdateProductDTO = z.infer<typeof UpdateProductDTO>;
