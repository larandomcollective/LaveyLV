// Lista de espera en Cloudflare: guarda cada correo una sola vez en la base de datos D1 «lavey-lv-espera».
// Todo lo demás (la web) lo sirve Cloudflare directamente; aquí solo llegan las peticiones a /api/.
const CORREO = /^([a-z0-9_%+'-]+\.)*[a-z0-9_%+'-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
const responde = (status) => Response.json({ ok: status === 200 }, { status, headers: { 'Cache-Control': 'no-store' } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/espera') return responde(404);
    if (request.method !== 'POST') return responde(405);
    if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) return responde(415);
    const origen = request.headers.get('Origin');
    if (origen && origen !== url.origin) return responde(403);

    const { success } = await env.LIMITE.limit({ key: request.headers.get('CF-Connecting-IP') || 'local' });
    if (!success) return responde(429);

    let email;
    try {
      const texto = await request.text();
      if (texto.length > 1024) return responde(413);
      email = JSON.parse(texto)?.email;
    } catch {
      return responde(400);
    }
    if (typeof email !== 'string' || email.length > 254 || email.split('@')[0].length > 64 || !CORREO.test(email)) return responde(400);

    const guarda = () => env.ESPERA.prepare('INSERT OR IGNORE INTO espera (email) VALUES (?)').bind(email.toLowerCase()).run();
    try {
      try {
        await guarda();
      } catch (error) {
        if (!String(error).includes('no such table')) throw error;
        await env.ESPERA.prepare('CREATE TABLE IF NOT EXISTS espera (email TEXT PRIMARY KEY COLLATE NOCASE, alta_utc TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
        await guarda();
      }
    } catch (error) {
      console.error('No se pudo guardar un alta:', String(error));
      return responde(503);
    }
    return responde(200);
  },
};
