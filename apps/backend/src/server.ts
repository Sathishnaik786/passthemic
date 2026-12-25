import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import cookie from '@fastify/cookie';
import rateLimit from '@fastify/rate-limit';
import { createDb } from '@passthemic/database';
import { config } from './config.js';
import { authRoutes } from './routes/auth.js';
import { contentRoutes } from './routes/content.js';
import { readerRoutes } from './routes/reader.js';
import { adminRoutes } from './routes/admin.js';
import { translationRoutes } from './routes/translations.js';
import { monetizationRoutes } from './routes/monetization.js';

export async function buildServer() {
  const app = Fastify({ logger: true });
  const db = createDb(config.databaseUrl);

  await app.register(helmet);
  await app.register(cors, {
    origin: config.corsOrigins,
    credentials: true,
  });
  await app.register(cookie, { secret: config.cookieSecret });
  await app.register(rateLimit, { max: 120, timeWindow: '1 minute' });

  app.get('/health', async () => ({
    status: 'ok',
    service: 'passthemic-backend',
    timestamp: new Date().toISOString(),
  }));

  await authRoutes(app, db);
  await contentRoutes(app, db);
  await readerRoutes(app, db);
  await adminRoutes(app, db);
  await translationRoutes(app, db);
  await monetizationRoutes(app, db);

  return app;
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const app = await buildServer();
  await app.listen({ port: config.port, host: config.host });
}
