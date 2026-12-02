// Pixel próprio do Saladas no Pote (2567180430430800). Nunca misturar com pixel de outra oferta.
// Aqui saem PageView, ViewContent e AddToCart (clique no botão de compra).
// InitiateCheckout e Purchase saem da Wiven, no mesmo pixel, para não contar em dobro.
// Página estática: não tem servidor, então a API de Conversões das compras fica com a Wiven.
(function () {
  var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname); // prévia: não manda nada
  var PIXEL = "2567180430430800";
  var PRODUTO = {
    content_name: "Saladas no Pote + Molhos",
    content_ids: ["saladas-no-pote"],
    content_type: "product",
    value: 29.9,
    currency: "BRL"
  };

  function uid() {
    return "ev_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
  }
  function enviar(nome, dados) {
    if (LOCAL) { console.log("[prévia] evento", nome); return; }
    fbq("track", nome, dados || {}, { eventID: uid() });
  }

  if (!LOCAL) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", PIXEL);
    fbq("track", "PageView", {}, { eventID: uid() });
  }
  enviar("ViewContent", PRODUTO);

  // Clique em qualquer botão que leva ao checkout = AddToCart
  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest('a[href*="checkout.wiven.com.br"]');
    if (link) enviar("AddToCart", PRODUTO);
  }, true);
})();
