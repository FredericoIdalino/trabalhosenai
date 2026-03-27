import { z } from 'zod';

export const CreateUserDTO = z.object({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
  avatar: z.string().url('URL inválida').optional(),
  role: z.enum(['admin', 'cliente']).default('cliente'),
});

export type CreateUserDTO = z.infer<typeof CreateUserDTO>;
