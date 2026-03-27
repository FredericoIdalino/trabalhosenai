import { ILinkRepository } from '../domain/ILinkRepository';
import { AppError } from '../../../shared/errors/AppError';

export class RemoveLinkUseCase {
  constructor(private linkRepository: ILinkRepository) {}

  async execute(id: string): Promise<void> {
    const link = await this.linkRepository.findById(id);
    if (!link) throw new AppError('Link não encontrado', 404);
    await this.linkRepository.delete(id);
  }
}
