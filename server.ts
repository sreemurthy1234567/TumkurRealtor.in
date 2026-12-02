import express from 'express';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const LEGACY_UPLOAD_DIR = path.resolve(process.cwd(), 'data', 'uploads');
const PUBLIC_UPLOAD_DIR = path.resolve(process.cwd(), 'public', 'uploads');

async function startServer() {
  const app = express();

  // Serve any uploaded assets safely
  app.get('/uploads/:filename', (req, res) => {
    const filename = String(req.params.filename || '');
    if (!/^[a-f0-9-]+\.(jpg|jpeg|png|webp)$/.test(filename)) {
      res.status(404).end();
      return;
    }

    const publicTarget = path.resolve(PUBLIC_UPLOAD_DIR, filename);
    const legacyTarget = path.resolve(LEGACY_UPLOAD_DIR, filename);

    if (publicTarget.startsWith(PUBLIC_UPLOAD_DIR + path.sep) && fs.existsSync(publicTarget)) {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=2592000');
      res.sendFile(publicTarget);
      return;
    }

    if (legacyTarget.startsWith(LEGACY_UPLOAD_DIR + path.sep) && fs.existsSync(legacyTarget)) {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=2592000');
      res.sendFile(legacyTarget);
      return;
    }

    res.status(404).end();
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Tumkur Realtors server running on http://0.0.0.0:${port}`);
  });
}

startServer();
