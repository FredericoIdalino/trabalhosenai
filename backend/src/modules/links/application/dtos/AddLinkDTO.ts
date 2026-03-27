import { z } from 'zod';

export const AddLinkDTO = z.object({
  title: z.string().min(1, 'Título é obrigatório'),
  url: z.string().url('URL inválida'),
  userId: z.string().uuid('userId inválido'),
});

export type AddLinkDTO = z.infer<typeof AddLinkDTO>;
