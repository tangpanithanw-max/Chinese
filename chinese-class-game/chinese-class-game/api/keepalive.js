// Vercel Cron: ยิงคำขอเล็ก ๆ ไปที่ Supabase วันละครั้ง เพื่อกันโปรเจกต์แพ็กเกจฟรีถูกหยุดจากการไม่มีการใช้งาน 7 วัน
// ใช้ตัวแปร VITE_SUPABASE_URL และ VITE_SUPABASE_ANON_KEY ที่ตั้งไว้ใน Vercel อยู่แล้ว (ไม่ต้องเพิ่มอะไร)
export default async function handler(req, res) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return res.status(500).json({ ok: false, error: 'missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY' });
  try {
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/vocabulary?select=no&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` }
    });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok, supabaseStatus: r.status, time: new Date().toISOString() });
  } catch (e) {
    return res.status(502).json({ ok: false, error: String(e) });
  }
}
