export interface ProductFormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'select' | 'multiselect' | 'boolean' |
        'date' | 'datetime' | 'textarea' | 'url' | 'phone' | 'color' | 'slider';
  required?: boolean;
  placeholder?: string;
  defaultValue?: unknown;
  tooltip?: string;
  disabled?: boolean;
  hidden?: boolean;
  options?: { value: string; label: string }[];
  min?: number;
  max?: number;
  step?: number;
  rows?: number;
  minLength?: number;
  maxLength?: number;
}

export interface ProductFormSchema {
  fields: ProductFormField[];
}

export class TenantEntity {
  public id: string;
  public name: string;
  public email?: string;
  public phone?: string;
  public document?: string;
  public userId: string;
  public productFormSchema?: ProductFormSchema;
  public createdAt: Date;
  public updatedAt: Date;

  constructor(data: {
    id: string;
    name: string;
    email?: string | null;
    phone?: string | null;
    document?: string | null;
    userId: string;
    productFormSchema?: string | null;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email ?? undefined;
    this.phone = data.phone ?? undefined;
    this.document = data.document ?? undefined;
    this.userId = data.userId;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;

    if (data.productFormSchema) {
      try {
        this.productFormSchema = JSON.parse(data.productFormSchema);
      } catch {
        this.productFormSchema = { fields: [] };
      }
    }
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      document: this.document,
      userId: this.userId,
      productFormSchema: this.productFormSchema ?? null,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
