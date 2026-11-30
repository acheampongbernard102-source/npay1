import 'dotenv/config';
import express from 'express';
import path from 'path';
import { initDatabase, UPLOAD_ROOT } from './server/db';
import { apiRouter, syncEnvAdminFromEnvironment } from './server/routes';

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  initDatabase();
  syncEnvAdminFromEnvironment();

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '8mb' }));

  // Serve uploaded images safely with nosniff
  app.use('/uploads', (_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  }, express.static(UPLOAD_ROOT));

  // API routes
  app.use('/api', apiRouter);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NPAY server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start NPAY server:', err);
  process.exit(1);
});
