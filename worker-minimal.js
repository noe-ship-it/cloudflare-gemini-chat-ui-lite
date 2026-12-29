export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/chat' && request.method === 'POST') {
      const { prompt } = await request.json();
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: String(prompt || '') }] }] })
        }
      );
      const data = await res.json();
      return Response.json({ reply: data?.candidates?.[0]?.content?.parts?.[0]?.text || '' });
    }
    return new Response('Cloudflare + Gemini Lite Worker running. POST /api/chat with {"prompt":"Hello"}');
  }
};
