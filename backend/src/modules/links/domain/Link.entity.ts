export class LinkEntity {
  public id: string;
  public title: string;
  public url: string;
  public userId: string;
  public createdAt: Date;

  constructor(data: {
    id: string;
    title: string;
    url: string;
    userId: string;
    createdAt: Date;
  }) {
    this.id = data.id;
    this.title = data.title;
    this.url = data.url;
    this.userId = data.userId;
    this.createdAt = data.createdAt;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      url: this.url,
      userId: this.userId,
      createdAt: this.createdAt,
    };
  }
}
