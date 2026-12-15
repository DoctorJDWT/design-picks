import { analytics, current } from './analytics.mjs';

const origin = 'https://doctorjdwt.github.io';
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'POST',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store'
};

export default {
  async fetch(request, env) {
    const reply = status => new Response(null, {status, headers});
    const path = new URL(request.url).pathname;
    if (path === '/admin' || path === '/admin.csv') return analytics(request, env);
    if (path !== '/v1' && path !== '/v2') return reply(404);
    const version = path === '/v2' ? current : 'mixed-v1';
    if (request.headers.get('Origin') !== origin) return reply(403);
    if (request.method === 'OPTIONS') return reply(204);
    if (request.method !== 'POST') return reply(405);
    if (request.headers.get('Content-Type') !== 'application/json') return reply(415);
    const length = Number(request.headers.get('Content-Length'));
    if (!length || length > 160) return reply(413);
    const {success} = await env.LIMIT.limit({key: request.headers.get('CF-Connecting-IP')});
    if (!success) return reply(429);
    const payload = await request.json().catch(() => null);
    if (!payload || typeof payload.id !== 'string' || typeof payload.votes !== 'string' ||
        !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(payload.id) ||
        !/^[DST]{10}$/.test(payload.votes)) return reply(400);
    await env.DB.prepare(`INSERT INTO ballots(id,version,votes) VALUES (?, ?, ?) ON CONFLICT(id) DO NOTHING`)
      .bind(payload.id, version, payload.votes).run();
    return reply(204);
  }
};
