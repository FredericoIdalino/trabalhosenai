import { z } from 'zod';

export const UpdateUserDTO = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  avatar: z.string().url().optional(),
  role: z.enum(['admin', 'cliente']).optional(),
});

export type UpdateUserDTO = z.infer<typeof UpdateUserDTO>;
