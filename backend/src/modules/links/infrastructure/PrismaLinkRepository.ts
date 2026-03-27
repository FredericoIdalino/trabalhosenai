import prisma from '../../../infra/database/prisma';
import { ILinkRepository } from '../domain/ILinkRepository';
import { LinkEntity } from '../domain/Link.entity';

export class PrismaLinkRepository implements ILinkRepository {
  private map(data: { id: string; title: string; url: string; userId: string; createdAt: Date }): LinkEntity {
    return new LinkEntity({ id: data.id, title: data.title, url: data.url, userId: data.userId, createdAt: data.createdAt });
  }

  async findById(id: string): Promise<LinkEntity | null> {
    const row = await prisma.link.findUnique({ where: { id } });
    return row ? this.map(row) : null;
  }

  async findByUserId(userId: string): Promise<LinkEntity[]> {
    const rows = await prisma.link.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
    return rows.map((r) => this.map(r));
  }

  async save(link: LinkEntity): Promise<LinkEntity> {
    const row = await prisma.link.create({
      data: { id: link.id, title: link.title, url: link.url, userId: link.userId },
    });
    return this.map(row);
  }

  async delete(id: string): Promise<void> {
    await prisma.link.delete({ where: { id } });
  }
}
