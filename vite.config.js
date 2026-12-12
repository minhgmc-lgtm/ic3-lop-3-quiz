import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

function vietnameseTtsMiddleware() {
  const handler = async (req, res, next) => {
    if (!req.url || !req.url.startsWith('/api/tts')) {
      return next();
    }
    try {
      const urlObj = new URL(req.url, 'http://localhost');
      const text = (urlObj.searchParams.get('q') || '').trim();
      if (!text) {
        res.statusCode = 400;
        res.end('Missing q parameter');
        return;
      }

      const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=vi&q=${encodeURIComponent(text)}`;
      const upstream = await fetch(ttsUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0'
        }
      });

      if (!upstream.ok) {
        res.statusCode = upstream.status;
        res.end('TTS upstream error');
        return;
      }

      const arrayBuffer = await upstream.arrayBuffer();
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.end(Buffer.from(arrayBuffer));
    } catch {
      res.statusCode = 500;
      res.end('TTS proxy error');
    }
  };

  return {
    name: 'vietnamese-tts-proxy',
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), vietnameseTtsMiddleware()]
});
