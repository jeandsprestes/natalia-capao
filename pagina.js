// Página da Natália: liga os botões ao WhatsApp, mostra o botão fixo fora da abertura e do final,
// e faz as seções aparecerem de leve. Sem JavaScript, a página funciona igual (só sem esses toques).
(function () {
  var numero = (document.body.getAttribute("data-whatsapp") || "").replace(/\D/g, "");
  var mensagem = "Olá, Natália! Vi sua página e quero saber como começar a receber hóspedes.";
  var botoes = document.querySelectorAll(".js-whatsapp");

  if (numero) {
    var link = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);
    botoes.forEach(function (b) { b.href = link; b.target = "_blank"; b.rel = "noopener"; });
    var escrito = document.querySelector(".js-numero");
    if (escrito && numero.length >= 12) {   // 55 + DDD + número
      var n = numero.slice(2);
      escrito.textContent = "WhatsApp: (" + n.slice(0, 2) + ") " + n.slice(2, n.length - 4) + "-" + n.slice(-4);
      escrito.hidden = false;
    }
  } else {
    var aviso = document.querySelector(".aviso-previa");
    if (aviso) aviso.hidden = false;
  }

  if (!("IntersectionObserver" in window)) return;

  // botão fixo: aparece quando a abertura sai da tela e some quando a chamada final aparece
  var fixo = document.querySelector(".botao-fixo");
  var abertura = document.querySelector(".abertura");
  var final = document.getElementById("fale-comigo");
  var vendo = { abertura: true, final: false };
  var atualiza = function () { fixo.classList.toggle("visivel", !vendo.abertura && !vendo.final); };
  new IntersectionObserver(function (es) {
    es.forEach(function (e) { vendo[e.target === abertura ? "abertura" : "final"] = e.isIntersecting; });
    atualiza();
  }).observe(abertura);
  new IntersectionObserver(function (es) {
    es.forEach(function (e) { vendo.final = e.isIntersecting; });
    atualiza();
  }).observe(final);

  // seções aparecem de leve ao entrar na tela (uma vez só)
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("js");
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vista"); obs.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll("main .faixa").forEach(function (s) { s.classList.add("revela"); obs.observe(s); });
})();
