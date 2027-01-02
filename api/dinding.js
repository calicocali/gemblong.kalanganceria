// Penyimpanan bersama harapan & ulasan (Upstash Redis lewat Vercel)
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function redis(...cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(cmd) });
  if (!r.ok) throw new Error('redis');
  return (await r.json()).result;
}
const bersih = (v, n) => String(v ?? '').trim().slice(0, n);

export default async function handler(req, res) {
  if (!URL_ || !TOKEN) return res.status(503).json({ error: 'database belum disambungkan' });
  try {
    const b = req.method === 'POST' ? req.body || {} : req.query;
    if (!['harapan', 'ulasan'].includes(b.t)) return res.status(400).end();
    const key = 'gk:' + b.t;
    if (req.method === 'GET') {
      const rows = await redis('LRANGE', key, 0, 499);
      return res.status(200).json({ items: rows.map((x) => JSON.parse(x)) });
    }
    if (req.method !== 'POST' || b.web) return res.status(400).end();
    const item = { dari: bersih(b.dari, 30), pesan: bersih(b.pesan, 400), waktu: Date.now() };
    if (b.t === 'harapan') {
      item.untuk = bersih(b.untuk, 30);
      if (/^([A-Za-z0-9]{22}|it\d{5,15})$/.test(b.lagu || '')) { item.lagu = b.lagu; item.judul = bersih(b.judul, 90); }
    }
    else {
      item.rasa = bersih(b.rasa, 20);
      item.bintang = Math.min(5, Math.max(1, parseInt(b.bintang, 10) || 5));
    }
    if (!item.dari || !item.pesan || (b.t === 'harapan' && !item.untuk)) return res.status(400).end();
    const ip = 'gk:rl:' + String(req.headers['x-forwarded-for'] || '').split(',')[0];
    const n = await redis('INCR', ip);
    if (n === 1) await redis('EXPIRE', ip, 60);
    if (n > 5) return res.status(429).end();
    await redis('LPUSH', key, JSON.stringify(item));
    await redis('LTRIM', key, 0, 499);
    return res.status(201).json({ ok: true });
  } catch {
    return res.status(500).json({ error: 'server' });
  }
}
