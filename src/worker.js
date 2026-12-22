// Paylaşım kartları tam adres ister. Alan adını elle yazmamak için
// göreli og:image / og:url değerleri, sayfanın açıldığı adrese göre tamamlanır.
const absolute = (origin) => ({
  element(el) {
    const value = el.getAttribute('content');
    if (value && value.startsWith('/')) el.setAttribute('content', origin + value);
  },
});

export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
    const a = absolute(new URL(request.url).origin);
    return new HTMLRewriter()
      .on('meta[property="og:image"]', a)
      .on('meta[property="og:url"]', a)
      .on('meta[name="twitter:image"]', a)
      .transform(res);
  },
};
