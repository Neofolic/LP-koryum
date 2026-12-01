// Recebe o formulário em /api/lead e repassa ao CRM assinado (HMAC-SHA256 hex no header x-deskcomm-signature).
// A URL e a chave ficam nos secrets do Worker (CRM_WEBHOOK_URL, CRM_WEBHOOK_SECRET), nunca no front.
const CAMPOS = ['nome', 'email', 'whatsapp', 'ddi', 'instagram', 'segmento', 'profissionais', 'origem', 'plano_interesse', 'enviado_em'];

async function hmacHex(segredo, corpo) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(segredo), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const s = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(corpo));
  return [...new Uint8Array(s)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });

async function lead(request, env) {
  if (request.method !== 'POST') return json({ ok: false }, 405);
  if (!env.CRM_WEBHOOK_URL || !env.CRM_WEBHOOK_SECRET) return json({ ok: false, erro: 'crm_nao_configurado' }, 500);
  let entrada;
  try { entrada = await request.json(); } catch { return json({ ok: false }, 400); }
  const dados = {};
  for (const c of CAMPOS) if (entrada[c] != null) dados[c] = String(entrada[c]).slice(0, 300);
  if (!dados.nome || !dados.email) return json({ ok: false }, 400);
  dados.telefone = dados.whatsapp;
  const corpo = JSON.stringify(dados);
  const r = await fetch(env.CRM_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-deskcomm-signature': await hmacHex(env.CRM_WEBHOOK_SECRET, corpo) },
    body: corpo,
  });
  return json({ ok: r.ok, crm_status: r.status }, r.ok ? 200 : 502);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/lead') return lead(request, env);
    return env.ASSETS.fetch(request);
  },
};
