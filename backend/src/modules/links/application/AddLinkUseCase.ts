import { v4 as uuid } from 'uuid';
import { AddLinkDTO } from './dtos/AddLinkDTO';
import { ILinkRepository } from '../domain/ILinkRepository';
import { LinkEntity } from '../domain/Link.entity';
import { AppError } from '../../../shared/errors/AppError';

export class AddLinkUseCase {
  constructor(private linkRepository: ILinkRepository) {}

  async execute(dto: AddLinkDTO): Promise<LinkEntity> {
    try {
      new URL(dto.url);
    } catch {
      throw new AppError('URL inválida', 400);
    }

    const link = new LinkEntity({
      id: uuid(),
      title: dto.title,
      url: dto.url,
      userId: dto.userId,
      createdAt: new Date(),
    });

    return this.linkRepository.save(link);
  }
}
