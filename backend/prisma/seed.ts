import { PrismaClient } from '../src/generated/prisma-sqlite';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash('admin123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@admin.com' },
    update: {},
    create: {
      id: 'admin-user-seed-00000001',
      name: 'Administrador',
      email: 'admin@admin.com',
      password: hashed,
      role: 'admin',
    },
  });

  console.log('Seed concluído: admin@admin.com / admin123');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
