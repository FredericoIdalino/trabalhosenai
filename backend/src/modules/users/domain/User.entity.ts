import bcrypt from 'bcryptjs';

export class UserEntity {
  public id: string;
  public name: string;
  public email: string;
  public password: string;
  public avatar?: string;
  public role: 'admin' | 'cliente';
  public createdAt: Date;
  public updatedAt: Date;

  constructor(data: {
    id: string;
    name: string;
    email: string;
    password: string;
    avatar?: string | null;
    role: 'admin' | 'cliente';
    createdAt: Date;
    updatedAt: Date;
  }) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
    this.avatar = data.avatar ?? undefined;
    this.role = data.role;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  async validatePassword(plain: string): Promise<boolean> {
    return bcrypt.compare(plain, this.password);
  }

  static async hashPassword(plain: string): Promise<string> {
    return bcrypt.hash(plain, 10);
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      avatar: this.avatar,
      role: this.role,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
