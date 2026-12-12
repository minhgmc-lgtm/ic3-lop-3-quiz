export default async function handler(req, res) {
  const text = (req.query?.q || '').toString().trim();
  if (!text) {
    res.status(400).send('Missing q parameter');
    return;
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
