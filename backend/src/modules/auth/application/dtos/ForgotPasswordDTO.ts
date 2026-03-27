import { z } from 'zod';

export const ForgotPasswordDTO = z.object({
  email: z.string().email('Email inválido'),
});

export type ForgotPasswordDTO = z.infer<typeof ForgotPasswordDTO>;
