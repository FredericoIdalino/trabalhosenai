import { z } from 'zod';

export const CreateProductDTO = z.object({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  description: z.string().optional(),
  price: z.number().positive('Preço deve ser positivo'),
  clienteId: z.string().uuid('clienteId inválido'),
});

export type CreateProductDTO = z.infer<typeof CreateProductDTO>;
