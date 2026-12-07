(function () {
  var C = window.SITE_CONFIG || {};
  function wa(msg) {
    return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg || C.mensagemPadrao || "");
  }
  function each(sel, fn) { document.querySelectorAll(sel).forEach(fn); }
  function abrirFora(a) { a.target = "_blank"; a.rel = "noopener"; }

  each(".js-wa", function (a) { a.href = wa(C.mensagemPadrao); abrirFora(a); });
  each(".js-area", function (a) { a.href = wa(C.mensagemAreaProtegida); abrirFora(a); });
  each(".js-plano", function (a) {
    var p = (C.planos || {})[a.dataset.plano] || {};
    a.href = p.linkPagamento ? p.linkPagamento : wa(p.mensagem);
    abrirFora(a);
  });

  each(".js-wa-texto", function (e) { e.textContent = C.whatsappExibicao || ""; });
  each(".js-tel24", function (e) { e.textContent = C.telefone24h || ""; });
  each(".js-endereco", function (e) { e.textContent = C.endereco || ""; });
  each(".js-avaliacoes", function (e) { e.textContent = C.totalAvaliacoesGoogle || ""; });
  each(".js-email", function (a) { a.href = "mailto:" + C.email; a.textContent = C.email; });
  each(".js-site", function (a) { a.href = C.siteEmpresa; a.textContent = C.siteEmpresaTexto; abrirFora(a); });

  var fotos = C.fotos || {};
  each("img[data-foto]", function (img) {
    var src = fotos[img.dataset.foto];
    if (src) img.src = src; else img.style.display = "none";
    img.loading = "lazy";
  });

  var deps = C.depoimentos || [];
  if (deps.length) {
    var lista = document.getElementById("lista-depoimentos");
    deps.forEach(function (d) {
      var div = document.createElement("div");
      div.className = "depo";
      var est = document.createElement("div"); est.className = "estrelas"; est.textContent = "★★★★★";
      var p = document.createElement("p"); p.textContent = "“" + d.texto + "”";
      var b = document.createElement("b"); b.textContent = d.nome;
      div.append(est, p, b); lista.appendChild(div);
    });
    document.getElementById("depoimentos").hidden = false;
  }

  each(".menu a", function (a) { a.addEventListener("click", function () { document.getElementById("menu").classList.remove("open"); }); });
  document.getElementById("ano").textContent = new Date().getFullYear();
})();
