export default async function handler(req, res) {
  const text = (req.query?.q || '').toString().trim();
  if (!text) {
    res.status(400).send('Missing q parameter');
    return;
  }

  try {
    const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=vi&q=${encodeURIComponent(text)}`;
    const upstream = await fetch(ttsUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0'
      }
    });

    if (!upstream.ok) {
      res.status(upstream.status).send('TTS upstream error');
      return;
    }

    const arrayBuffer = await upstream.arrayBuffer();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, max-age=86400');
    res.status(200).send(Buffer.from(arrayBuffer));
  } catch {
    res.status(500).send('TTS proxy error');
  }
}
