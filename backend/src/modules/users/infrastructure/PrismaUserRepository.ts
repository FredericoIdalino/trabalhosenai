import prisma from '../../../infra/database/prisma';
import { IUserRepository } from '../domain/IUserRepository';
import { UserEntity } from '../domain/User.entity';

export class PrismaUserRepository implements IUserRepository {
  private map(data: {
    id: string; name: string; email: string; password: string;
    avatar: string | null; role: string; createdAt: Date; updatedAt: Date;
  }): UserEntity {
    return new UserEntity({
      id: data.id,
      name: data.name,
      email: data.email,
      password: data.password,
      avatar: data.avatar,
      role: data.role as 'admin' | 'cliente',
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  }

  async findById(id: string): Promise<UserEntity | null> {
    const row = await prisma.user.findUnique({ where: { id } });
    return row ? this.map(row) : null;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const row = await prisma.user.findUnique({ where: { email } });
    return row ? this.map(row) : null;
  }

  async findAll(): Promise<UserEntity[]> {
    const rows = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
    return rows.map((r) => this.map(r));
  }

  async save(user: UserEntity): Promise<UserEntity> {
    const row = await prisma.user.create({
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        password: user.password,
        avatar: user.avatar,
        role: user.role,
      },
    });
    return this.map(row);
  }

  async update(user: UserEntity): Promise<UserEntity> {
    const row = await prisma.user.update({
      where: { id: user.id },
      data: {
        name: user.name,
        email: user.email,
        password: user.password,
        avatar: user.avatar,
        role: user.role,
        updatedAt: user.updatedAt,
      },
    });
    return this.map(row);
  }

  async delete(id: string): Promise<void> {
    await prisma.user.delete({ where: { id } });
  }
}
