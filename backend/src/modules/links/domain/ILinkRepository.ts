import { LinkEntity } from './Link.entity';

export interface ILinkRepository {
  findById(id: string): Promise<LinkEntity | null>;
  findByUserId(userId: string): Promise<LinkEntity[]>;
  save(link: LinkEntity): Promise<LinkEntity>;
  delete(id: string): Promise<void>;
}
