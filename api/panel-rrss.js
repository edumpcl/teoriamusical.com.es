/**
 * /panel/rrss-datos/  ->  cifras de los vídeos en redes para /panel/rrss/.
 *
 * Los datos los recoge cada mañana el ordenador de Eduardo (repositorio privado
 * de los vídeos) y los deja en un almacén privado de Supabase. Esta función solo
 * los lee: ni las cifras ni las claves de las redes pasan por este repositorio,
 * que es público.
 *
 * PROTECCION: middleware.ts cubre /panel/* y /api/*, como en panel-datos.js.
 *
 * VARIABLE DE ENTORNO (Vercel, Production):
 *   PANEL_RRSS_URL   enlace firmado de Supabase Storage; solo permite leer ese
 *                    archivo. Sin ella responde 503.
 */
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const url = process.env.PANEL_RRSS_URL;
  if (!url) return res.status(503).json({ error: 'sin configurar' });
  try {
    const r = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error('almacen ' + r.status);
    return res.status(200).json(await r.json());
  } catch (e) {
    console.error('panel-rrss:', e && /^almacen \d+$/.test(e.message) ? e.message : e && e.name);   // el mensaje no lleva la URL firmada
    return res.status(502).json({ error: 'no disponible' });
  }
};
