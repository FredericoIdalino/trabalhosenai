import { z } from 'zod';

export const CreateTenantDTO = z.object({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  email: z.string().email('Email inválido').optional(),
  phone: z.string().optional(),
  document: z.string().optional(),
  productFormSchema: z.record(z.unknown()).optional(),
});

export type CreateTenantDTO = z.infer<typeof CreateTenantDTO>;
