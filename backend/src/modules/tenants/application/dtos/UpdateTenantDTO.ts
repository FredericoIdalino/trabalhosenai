import { z } from 'zod';

export const UpdateTenantDTO = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  document: z.string().optional(),
  productFormSchema: z.record(z.unknown()).optional(),
});

export type UpdateTenantDTO = z.infer<typeof UpdateTenantDTO>;
