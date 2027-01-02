// Cari lagu Spotify. Butuh SPOTIFY_CLIENT_ID dan SPOTIFY_CLIENT_SECRET di Vercel (akun pemilik app harus Premium).
let token, habis = 0;
export default async function handler(req, res) {
  const id = String(req.query.id || ''), q = String(req.query.q || '').trim().slice(0, 80);
  try {
    const artist = String(req.query.artist || '').slice(0, 120), track = String(req.query.track || '').slice(0, 150);
    if (artist && track) { // cocokkan lagu Apple ke Spotify, gratis tanpa kunci (ListenBrainz)
      const album = String(req.query.album || '').replace(/ - (Single|EP)$/, '').slice(0, 150);
      for (const release_name of album ? [album, ''] : ['']) {
        const r = await fetch('https://labs.api.listenbrainz.org/spotify-id-from-metadata/json?' + new URLSearchParams({ artist_name: artist, release_name, track_name: track }), { signal: AbortSignal.timeout(4000) });
        if (!r.ok) throw new Error('listenbrainz ' + r.status);
        const sid = (await r.json())?.[0]?.spotify_track_ids?.[0];
        if (sid) { res.setHeader('Cache-Control', 's-maxage=86400'); return res.status(200).json({ id: sid }); }
      }
      return res.status(200).json({ id: null });
    }
    if (/^[A-Za-z0-9]{22}$/.test(id)) { // judul dari link, tanpa kunci
      const r = await fetch('https://open.spotify.com/oembed?url=https://open.spotify.com/track/' + id);
      return r.ok ? res.status(200).json({ judul: (await r.json()).title }) : res.status(404).end();
    }
    if (q.length < 2) return res.status(400).end();
    const { SPOTIFY_CLIENT_ID: a, SPOTIFY_CLIENT_SECRET: b } = process.env;
    if (!a || !b) return res.status(503).json({ error: 'spotify belum diatur' });
    if (Date.now() > habis) {
      const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { Authorization: 'Basic ' + Buffer.from(a + ':' + b).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=client_credentials' });
      if (!r.ok) throw new Error('token ' + r.status);
      const t = await r.json();
      token = t.access_token; habis = Date.now() + (t.expires_in - 60) * 1000;
    }
    const r = await fetch('https://api.spotify.com/v1/search?type=track&limit=8&market=ID&q=' + encodeURIComponent(q), { headers: { Authorization: 'Bearer ' + token } });
    if (!r.ok) throw new Error('search ' + r.status);
    const items = (await r.json()).tracks.items.map((x) => ({ id: x.id, gambar: x.album?.images?.at(-1)?.url || '', judul: x.name + ' - ' + x.artists.map((s) => s.name).join(', ') }));
    res.setHeader('Cache-Control', 's-maxage=600');
    return res.status(200).json({ items });
  } catch (e) {
    console.error('lagu', e.message);
    return res.status(502).json({ error: 'spotify' });
  }
}
