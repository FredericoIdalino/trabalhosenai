export class ProductEntity {
  public id: string;
  public name: string;
  public description?: string;
  public price: number;
  public clienteId: string;
  public createdAt: Date;
  public updatedAt: Date;

  constructor(data: {
    id: string;
    name: string;
    description?: string | null;
    price: number;
    clienteId: string;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this.id = data.id;
    this.name = data.name;
    this.description = data.description ?? undefined;
    this.price = data.price;
    this.clienteId = data.clienteId;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      price: this.price,
      clienteId: this.clienteId,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
