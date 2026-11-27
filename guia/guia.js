/* Script compartilhado das páginas /guia/ (Pinterest)
   - Guarda o endereço do quiz e do Apps Script (um lugar só)
   - Carrega a tag do Pinterest
   - Leva os botões .js-quiz para o quiz com as UTMs e o tema da página
   - Esconde a imagem do topo se ela ainda não existir */

// Endereço do Apps Script publicado (App da Web), terminando em /exec.
// Enquanto estiver vazio, o quiz funciona, mas não salva na planilha nem envia e-mail.
window.CS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxmXjT3Q69VtKOX2X5Oul440myzp03gyxmj60rHLanm2iWcfswaq8LJpmlcsnaUgQhv/exec';

(function () {
  // Endereço do quiz do Pinterest
  var QUIZ_PATH = '/guia/teste';

  var tema = document.body.getAttribute('data-tema') || '';

  // Pinterest Tag (mesmo ID do site)
  !function(e){if(!window.pintrk){window.pintrk=function(){window.pintrk.queue.push(Array.prototype.slice.call(arguments))};var n=window.pintrk;n.queue=[],n.version="3.0";var t=document.createElement("script");t.async=!0,t.src=e;var r=document.getElementsByTagName("script")[0];r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");
  pintrk('load', '2613908257119');
  pintrk('page');
  pintrk('track', 'pagevisit', { line_items: [{ product_category: tema }] });

  // Repassa todos os parâmetros da URL (UTMs etc.) para o quiz e marca o tema
  var params = new URLSearchParams(window.location.search);
  params.set('tema', tema);
  if (!params.has('utm_source')) params.set('utm_source', 'pinterest');
  var quizUrl = QUIZ_PATH + '?' + params.toString();

  document.querySelectorAll('.js-quiz').forEach(function (a) {
    a.href = quizUrl;
    a.addEventListener('click', function () {
      pintrk('track', 'custom', { event_id: 'cta-' + tema });
    });
  });

  // Mantém as UTMs ao navegar entre as páginas do guia
  var utms = new URLSearchParams();
  params.forEach(function (v, k) { if (k.indexOf('utm_') === 0) utms.set(k, v); });
  if ([...utms.keys()].length) {
    document.querySelectorAll('.relacionados a').forEach(function (a) {
      a.href = a.getAttribute('href') + '?' + utms.toString();
    });
  }

  // Esconde a imagem do topo se o arquivo ainda não foi enviado
  document.querySelectorAll('img.hero-img').forEach(function (img) {
    function hide() { img.style.display = 'none'; }
    img.addEventListener('error', hide);
    if (img.complete && img.naturalWidth === 0) hide();
  });
})();
