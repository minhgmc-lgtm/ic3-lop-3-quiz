import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

async function synthesizeWithEdgeTTS(text) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata('vi-VN-HoaiMyNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text);

  return new Promise((resolve, reject) => {
    const chunks = [];
    audioStream.on('data', (chunk) => chunks.push(chunk));
    audioStream.on('end', () => {
      try {
        tts.close();
      } catch {
        // ignore
      }
      resolve(Buffer.concat(chunks));
    });
    audioStream.on('error', (err) => {
      try {
        tts.close();
      } catch {
        // ignore
      }
      reject(err);
    });
  });
}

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

      try {
        const buffer = await synthesizeWithEdgeTTS(text);
        if (buffer && buffer.length > 0) {
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=86400');
          res.end(buffer);
          return;
        }
      } catch {
        // fall back to Google TTS
      }

      const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=vi&q=${encodeURIComponent(text)}`;
      const upstream = await fetch(ttsUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0' }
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
