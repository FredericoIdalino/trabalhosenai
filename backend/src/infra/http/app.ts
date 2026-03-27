import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { AuthHandler } from '../../modules/auth/http/AuthHandler';
import { UserHandler } from '../../modules/users/http/UserHandler';
import { ProductHandler } from '../../modules/products/http/ProductHandler';
import { LinkHandler } from '../../modules/links/http/LinkHandler';
import { TenantHandler } from '../../modules/tenants/http/TenantHandler';
import { errorMiddleware } from '../../shared/middlewares/errorMiddleware';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', AuthHandler);
app.use('/users', UserHandler);
app.use('/products', ProductHandler);
app.use('/links', LinkHandler);
app.use('/tenants', TenantHandler);

app.use(errorMiddleware);

export default app;
