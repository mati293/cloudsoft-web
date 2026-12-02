// Función serverless (Vercel) para los formularios. Envía email vía Resend.
// Variables de entorno: RESEND_API_KEY, CONTACT_TO (por defecto info@cloudsoft.com.uy),
// CONTACT_FROM (remitente verificado en Resend), CRM_WEBHOOK_URL (opcional).
export const config = { runtime: 'edge' };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export default async function handler(req) {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const fd = await req.formData();
  if (fd.get('website')) return Response.json({ ok: true }); // honeypot
  const nombre = fd.get('nombre'), email = fd.get('email');
  if (!nombre || !email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email))) {
    return Response.json({ ok: false, error: 'Datos incompletos' }, { status: 400 });
  }
  const fields = [...fd.entries()].filter(([k, v]) => k !== 'website' && k !== 'archivo' && v !== '');
  const html = `<h2>Nuevo contacto desde la web (${esc(fd.get('formulario'))})</h2><table>${fields.map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>`;

  const attachments = [];
  const file = fd.get('archivo');
  if (file && typeof file === 'object' && file.size > 0) {
    if (file.size > 10 * 1024 * 1024) return Response.json({ ok: false, error: 'Archivo mayor a 10 MB' }, { status: 413 });
    const buf = new Uint8Array(await file.arrayBuffer());
    let bin = ''; for (let i = 0; i < buf.length; i++) bin += String.fromCharCode(buf[i]);
    attachments.push({ filename: file.name, content: btoa(bin) });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || 'Web Cloudsoft <web@cloudsoft.com.uy>',
      to: [process.env.CONTACT_TO || 'info@cloudsoft.com.uy'],
      reply_to: String(email),
      subject: `[Web] ${fd.get('formulario') === 'servicio' ? 'Servicio técnico' : 'Consulta'} · ${nombre}${fd.get('referencia') ? ' · ' + fd.get('referencia') : ''}`,
      html, attachments,
    }),
  });
  if (process.env.CRM_WEBHOOK_URL) {
    fetch(process.env.CRM_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(fields)) }).catch(() => {});
  }
  if (!res.ok) return Response.json({ ok: false }, { status: 502 });
  return Response.json({ ok: true });
}
