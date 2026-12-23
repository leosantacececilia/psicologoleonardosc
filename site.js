/* Scripts do site · Leonardo Santa Cecília
   1) Ano do rodapé.
   2) Medição: clique nos botões de WhatsApp, por página e por posição do botão.
      Não envia dados pessoais: só o nome da página e a posição do botão.
      - Com Google Tag Manager: o evento vai para o dataLayer como "whatsapp_click".
      - Com a Google Tag (gtag.js) direto na página: o evento é enviado por gtag('event', ...).
      Em nenhum caso há envio se não houver Tag Manager nem gtag instalados. */
(function () {
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  var pagina = document.body.getAttribute('data-page') || location.pathname;

  function registrar(posicao) {
    var parametros = { wa_page: pagina, wa_position: posicao };
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'whatsapp_click', parametros);
      return;
    }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'whatsapp_click', wa_page: pagina, wa_position: posicao });
  }

  var links = document.querySelectorAll('a[href*="wa.me"]');
  for (var i = 0; i < links.length; i++) {
    (function (a) {
      a.addEventListener('click', function () {
        registrar(a.getAttribute('data-wa') || 'outro');
      });
    })(links[i]);
  }
})();

/* 3) Menu no celular: fecha ao escolher uma página ou ao tocar fora. */
(function () {
  var menu = document.querySelector('.menu-m');
  if (!menu) return;
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.removeAttribute('open'); });
  document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.removeAttribute('open'); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.removeAttribute('open'); menu.querySelector('summary').focus(); }
  });
  menu.addEventListener('focusout', function (e) { if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.removeAttribute('open'); });
})();

/* 4) Botão flutuante: some enquanto outro botão de WhatsApp (fora o do topo) está na tela. */
(function () {
  var fab = document.querySelector('.fab');
  var alvos = [].slice.call(document.querySelectorAll('.btn[data-wa]:not([data-wa="cabecalho"])'));
  // no celular, também some nas perguntas frequentes, para não cobrir o "+"
  var faq = document.querySelector('.faq-list');
  if (faq && window.matchMedia('(max-width: 860px)').matches) alvos.push(faq);
  if (!fab || !alvos.length || !('IntersectionObserver' in window)) return;
  var visiveis = [];
  var obs = new IntersectionObserver(function (itens) {
    itens.forEach(function (x) {
      var i = visiveis.indexOf(x.target);
      if (x.isIntersecting && i < 0) visiveis.push(x.target);
      if (!x.isIntersecting && i >= 0) visiveis.splice(i, 1);
    });
    fab.classList.toggle('fab-oculto', visiveis.length > 0);
  });
  for (var i = 0; i < alvos.length; i++) obs.observe(alvos[i]);
})();

/* 5) Quem chega por anúncio do Google (endereço com utm_medium=cpc): a mensagem pronta do WhatsApp
      diz "Vi seu anúncio". Os links internos levam "origem=anuncio", para valer também nas outras
      páginas. Só lê o endereço da página: não grava cookie nem envia dado a ninguém. */
(function () {
  var MENSAGEM = 'Olá, Leonardo! Vi seu anúncio e gostaria de saber como funciona a terapia e os horários disponíveis.';
  if (typeof URLSearchParams !== 'function' || typeof URL !== 'function') return;
  var busca = new URLSearchParams(location.search);
  var doAnuncio = busca.get('origem') === 'anuncio' ||
    (busca.get('utm_source') === 'google' && busca.get('utm_medium') === 'cpc');
  if (!doAnuncio) return;

  var links = document.querySelectorAll('a[href]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i], href = a.getAttribute('href');
    if (href.indexOf('https://wa.me/') === 0) {
      a.setAttribute('href', href.split('?')[0] + '?text=' + encodeURIComponent(MENSAGEM));
      continue;
    }
    if (href.charAt(0) === '#') continue;
    var destino;
    try { destino = new URL(a.href); } catch (e) { continue; }
    if (destino.origin !== location.origin) continue;
    if (destino.pathname === location.pathname && destino.hash) {
      a.setAttribute('href', destino.hash); // âncora da própria página: não recarrega
      continue;
    }
    destino.searchParams.set('origem', 'anuncio');
    a.setAttribute('href', destino.href);
  }
})();
