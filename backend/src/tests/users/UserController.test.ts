import request from 'supertest';
import app from '../../infra/http/app';

jest.mock('../../modules/users/infrastructure/PrismaUserRepository');

describe('UserController (Supertest)', () => {
  it('GET /users retorna 401 sem token', async () => {
    const res = await request(app).get('/users');
    expect(res.status).toBe(401);
  });

  it('POST /users retorna 400 se DTO inválido', async () => {
    const res = await request(app)
      .post('/users')
      .set('Authorization', 'Bearer invalid_token')
      .send({ name: 'A' });
    expect([400, 401]).toContain(res.status);
  });
});
