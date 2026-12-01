// FAQ section for the English pages: faq([[question, answer], ...]) -> the same .tm-seccion / .tm-faq-item markup
// the Spanish pages use. dictionary-page.js reads these blocks back to build the FAQPage JSON-LD.
module.exports = function faq(items) {
  return `<section class="tm-seccion">
<div class="tm-seccion-inner">
<div class="tm-seccion-cabecera">
<h2 class="tm-seccion-titulo">Frequently Asked <span>Questions</span></h2>
</div>
<div>
<div class="tm-faq-list">
${items.map(([q, a]) => `    <div class="tm-faq-item">
      <div class="tm-faq-q">${q}</div>
      <div class="tm-faq-a">${a}</div>
    </div>`).join('\n')}
  </div>
</div>
</div>
</section>`;
};
