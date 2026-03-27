import { ILinkRepository } from '../domain/ILinkRepository';
import { LinkEntity } from '../domain/Link.entity';

export class ListLinksByUserUseCase {
  constructor(private linkRepository: ILinkRepository) {}

  async execute(userId: string): Promise<LinkEntity[]> {
    return this.linkRepository.findByUserId(userId);
  }
}
