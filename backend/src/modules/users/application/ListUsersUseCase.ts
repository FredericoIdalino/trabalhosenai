import { IUserRepository } from '../domain/IUserRepository';
import { UserEntity } from '../domain/User.entity';

export class ListUsersUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(): Promise<UserEntity[]> {
    return this.userRepository.findAll();
  }
}
