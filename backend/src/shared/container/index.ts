import { PrismaUserRepository } from '../../modules/users/infrastructure/PrismaUserRepository';
import { PrismaProductRepository } from '../../modules/products/infrastructure/PrismaProductRepository';
import { PrismaLinkRepository } from '../../modules/links/infrastructure/PrismaLinkRepository';

export const container = {
  userRepository: new PrismaUserRepository(),
  productRepository: new PrismaProductRepository(),
  linkRepository: new PrismaLinkRepository(),
};
