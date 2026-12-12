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

export default async function handler(req, res) {
  const text = (req.query?.q || '').toString().trim();
  if (!text) {
    res.status(400).send('Missing q parameter');
    return;
  }

  try {
    const buffer = await synthesizeWithEdgeTTS(text);
    if (buffer && buffer.length > 0) {
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, s-maxage=86400, max-age=86400');
      res.status(200).send(buffer);
      return;
    }
  } catch {
    // fall through to backup endpoints
  }

  const encoded = encodeURIComponent(text);
  const endpoints = [
    `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=vi&q=${encoded}`,
    `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=vi&q=${encoded}`
  ];

  for (const ttsUrl of endpoints) {
    try {
      const upstream = await fetch(ttsUrl, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
          Accept: 'audio/mpeg,audio/*;q=0.9,*/*;q=0.8'
        }
      });

      const contentType = upstream.headers.get('content-type') || '';
      if (upstream.ok && contentType.includes('audio')) {
        const arrayBuffer = await upstream.arrayBuffer();
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Cache-Control', 'public, s-maxage=86400, max-age=86400');
        res.status(200).send(Buffer.from(arrayBuffer));
        return;
      }
    } catch {
      // try next endpoint
    }
  }

  res.status(502).send('TTS upstream unavailable');
}
