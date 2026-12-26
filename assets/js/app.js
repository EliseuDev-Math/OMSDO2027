/* ============================================================================
 *  Lógica do site OMSDO 2027
 *  - Navegação por abas (com deep-link via #hash)
 *  - Sub-abas (Informações Gerais e Quem Somos)
 *  - Render do regulamento (regulamento.js -> window.REGULAMENTO)
 *  - Filtro de provas anteriores (data.js -> PROVAS)
 *  - Tabela de premiados (data.js -> PREMIACOES)
 * ==========================================================================*/
(function () {
  "use strict";

  /* ----------------------- Navegação principal ----------------------- */
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("[data-section]");
  var mainNav = document.getElementById("mainNav");
  var menuToggle = document.getElementById("menuToggle");

  function showSection(id) {
    sections.forEach(function (s) {
      s.hidden = s.getAttribute("data-section") !== id;
    });
    navLinks.forEach(function (l) {
      l.classList.toggle("active", l.getAttribute("data-nav") === id);
    });
    // fecha o menu mobile ao navegar
    if (mainNav) mainNav.classList.remove("open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var id = link.getAttribute("data-nav");
      showSection(id);
      if (history.replaceState) history.replaceState(null, "", "#" + id);
      else location.hash = id;
    });
  });

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function initFromHash() {
    var id = (location.hash || "").replace("#", "");
    var valid = ["inicio", "informacoes", "preparar", "quemsomos"];
    if (valid.indexOf(id) === -1) id = "inicio";
    showSection(id);
  }
  window.addEventListener("hashchange", initFromHash);

  /* ----------------------- Sub-abas ----------------------- */
  function setupSubtabs(container) {
    var tabs = container.querySelectorAll(".subtab");
    var panels = container.querySelectorAll(".subtab-panel");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-subtab");
        tabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle("active", on);
          t.setAttribute("aria-selected", on ? "true" : "false");
        });
        panels.forEach(function (p) {
          p.hidden = p.id !== target;
        });
      });
    });
  }
  document.querySelectorAll(".section").forEach(setupSubtabs);

  /* ----------------------- Render do Regulamento ----------------------- */
  function renderRegulamento() {
    var el = document.getElementById("regulamentoConteudo");
    if (!el || typeof REGULAMENTO === "undefined") return;
    var html = "";
    REGULAMENTO.forEach(function (b) {
      if (b.tipo === "titulo") {
        html += '<h2 class="reg-titulo">' + escapeHtml(b.texto) + "</h2>";
      } else if (b.tipo === "subtitulo") {
        html += '<p class="reg-subtitulo">' + escapeHtml(b.texto) + "</p>";
      } else if (b.tipo === "secao") {
        html += '<h3 class="reg-secao">' + escapeHtml(b.texto) + "</h3>";
      } else if (b.tipo === "artigo") {
        var corpo = escapeHtml(b.texto).replace(/\n/g, "<br/>");
        html += '<div class="reg-artigo"><span class="reg-num">' +
                escapeHtml(b.num) + "</span><span class=\"reg-texto\">" + corpo + "</span></div>";
      } else if (b.tipo === "anexo_nivel") {
        html += '<h4 class="reg-nivel">' + escapeHtml(b.nivel) + "</h4>";
        html += '<p class="reg-prereq">' + escapeHtml(b.prereq) + "</p>";
        b.categorias.forEach(function (c) {
          html += '<p class="reg-cat">' + escapeHtml(c.nome) + "</p><ul class=\"reg-itens\">";
          c.itens.forEach(function (i) {
            html += "<li>" + escapeHtml(i) + "</li>";
          });
          html += "</ul>";
        });
      } else if (b.tipo === "assinatura") {
        html += '<p class="reg-assinatura">' + escapeHtml(b.texto) + "</p>";
      }
    });
    el.innerHTML = html;
  }

  /* ----------------------- Provas anteriores (filtro) ----------------------- */
  function uniq(arr) {
    return arr.filter(function (v, i) { return arr.indexOf(v) === i; });
  }

  function renderProvas() {
    var fAno = document.getElementById("fAno");
    var fNivel = document.getElementById("fNivel");
    var fDia = document.getElementById("fDia");
    var grid = document.getElementById("gridProvas");
    var contador = document.getElementById("contadorProvas");
    if (!grid) return;

    var anos = uniq(PROVAS.map(function (p) { return p.ano; })).sort();
    var niveis = uniq(PROVAS.map(function (p) { return p.nivel; })).sort();
    var dias = uniq(PROVAS.map(function (p) { return p.dia; }));

    anos.forEach(function (a) {
      var o = document.createElement("option");
      o.value = a; o.textContent = a; fAno.appendChild(o);
    });
    niveis.forEach(function (n) {
      var o = document.createElement("option");
      o.value = n;
      o.textContent = "Nível " + n;
      if (n === 1) o.textContent += " (até 2026)";
      fNivel.appendChild(o);
    });
    // ordem dos dias: unico, 1, 2
    var ordemDia = { unico: 0, "1": 1, "2": 2 };
    dias.sort(function (a, b) { return (ordemDia[a] || 9) - (ordemDia[b] || 9); });
    var diaLabel = { unico: "Dia único", "1": "1º Dia", "2": "2º Dia" };
    dias.forEach(function (d) {
      var o = document.createElement("option");
      o.value = d; o.textContent = diaLabel[d] || d; fDia.appendChild(o);
    });

    function filtrar() {
      var va = fAno.value, vn = fNivel.value, vd = fDia.value;
      var res = PROVAS.filter(function (p) {
        return (va === "todos" || String(p.ano) === va) &&
               (vn === "todos" || String(p.nivel) === vn) &&
               (vd === "todos" || p.dia === vd);
      });
      desenhar(res);
    }

    function desenhar(lista) {
      grid.innerHTML = "";
      contador.textContent = lista.length + " prova(s) encontrada(s).";
      if (!lista.length) {
        grid.innerHTML = '<p class="vazio">Nenhuma prova corresponde a esse filtro.</p>';
        return;
      }
      lista.sort(function (a, b) {
        if (a.ano !== b.ano) return b.ano - a.ano;
        if (a.nivel !== b.nivel) return a.nivel - b.nivel;
        return (a.dia === "unico" ? 0 : parseInt(a.dia, 10)) -
               (b.dia === "unico" ? 0 : parseInt(b.dia, 10));
      });
      lista.forEach(function (p) {
        var card = document.createElement("article");
        card.className = "prova-card";
        card.innerHTML =
          '<div class="prova-top">' +
            '<span class="prova-ano">' + p.ano + "</span>" +
            '<span class="prova-nivel nivel-' + p.nivel + '">' + escapeHtml(p.nivelNome) + "</span>" +
          "</div>" +
          '<h4 class="prova-dia">' + escapeHtml(p.diaNome) + "</h4>" +
          '<p class="prova-meta">' + escapeHtml(p.data) + " · " + p.problemas + " problema(s)</p>" +
          '<a class="btn btn-download" href="' + p.arquivo + '" download>Baixar PDF</a>';
        grid.appendChild(card);
      });
    }

    [fAno, fNivel, fDia].forEach(function (s) {
      s.addEventListener("change", filtrar);
    });
    var limpar = document.getElementById("limparFiltros");
    if (limpar) limpar.addEventListener("click", function () {
      fAno.value = "todos"; fNivel.value = "todos"; fDia.value = "todos";
      filtrar();
    });

    filtrar();
  }

  /* ----------------------- Premiados ----------------------- */
  var PREMIO_LABEL = {
    "ouro": "Ouro",
    "prata": "Prata",
    "bronze": "Bronze",
    "menção honrosa": "Menção Honrosa",
    "mencao honrosa": "Menção Honrosa"
  };
  var PREMIO_ORDEM = { "ouro": 0, "prata": 1, "bronze": 2, "menção honrosa": 3, "mencao honrosa": 3 };

  function renderPremiados() {
    var pAno = document.getElementById("pAno");
    var pNivel = document.getElementById("pNivel");
    var area = document.getElementById("areaPremiados");
    if (!area) return;

    PREMIACOES.slice().sort(function (a, b) { return b.ano - a.ano; })
      .forEach(function (e) {
        var o = document.createElement("option");
        o.value = e.ano; o.textContent = e.ano + " (real)";
        pAno.appendChild(o);
      });

    function desenhar() {
      var ano = parseInt(pAno.value, 10);
      var nivel = parseInt(pNivel.value, 10);
      var edicao = PREMIACOES.find(function (e) { return e.ano === ano; });
      area.innerHTML = "";
      if (!edicao) { area.innerHTML = msgVazio(ano); return; }
      var lista = (edicao.niveis[nivel] || []).slice();
      if (!lista.length) { area.innerHTML = msgVazio(ano, nivel); return; }

      lista.forEach(function (a) { a._total = (a.pontos || []).reduce(function (s, x) { return s + (x || 0); }, 0); });
      lista.sort(function (a, b) {
        if (b._total !== a._total) return b._total - a._total;
        return (PREMIO_ORDEM[a.premio] ?? 9) - (PREMIO_ORDEM[b.premio] ?? 9);
      });

      var nProb = lista.reduce(function (m, a) { return Math.max(m, (a.pontos || []).length); }, 0);
      // A pontuação POR PROBLEMA é exibida a partir de 2026 (em 2025 aparece só o total).
      var porProblema = ano >= 2026 && nProb > 1;

      var html = '<div class="table-wrap"><table class="tabela-premiados">' +
        "<thead><tr><th>#</th><th>Nome</th><th>Cidade/UF</th><th>Prêmio</th>";
      if (porProblema) {
        for (var i = 1; i <= nProb; i++) html += "<th>P" + i + "</th>";
      }
      html += "<th>Total</th></tr></thead><tbody>";

      lista.forEach(function (a, idx) {
        var premioKey = (a.premio || "").toLowerCase();
        var cls = "premio-" + (PREMIO_ORDEM[premioKey] !== undefined ? premioKey.replace(/\s+/g, "-") : "outro");
        html += "<tr>" +
          '<td class="pos">' + (idx + 1) + "</td>" +
          "<td>" + escapeHtml(a.nome) + "</td>" +
          "<td>" + escapeHtml(a.cidade || "—") + "/" + escapeHtml(a.estado || "—") + "</td>" +
          '<td><span class="medalha ' + cls + '">' + escapeHtml(PREMIO_LABEL[premioKey] || a.premio) + "</span></td>";
        if (porProblema) {
          for (var j = 0; j < nProb; j++) {
            var v = (a.pontos && a.pontos[j] !== undefined) ? a.pontos[j] : "";
            html += '<td class="pts">' + v + "</td>";
          }
        }
        html += '<td class="total">' + a._total + "</td></tr>";
      });
      html += "</tbody></table></div>";
      area.innerHTML = html;
    }

    function msgVazio(ano, nivel) {
      var where = (nivel ? " do Nível " + nivel : "") + " de " + ano;
      return '<p class="vazio">Ainda não há premiados cadastrados' + where +
             '. Adicione os alunos em <code>assets/js/data.js</code> (objeto <code>PREMIACOES</code>).</p>';
    }

    pAno.addEventListener("change", desenhar);
    pNivel.addEventListener("change", desenhar);
    desenhar();
  }

  /* ----------------------- Util ----------------------- */
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ----------------------- Init ----------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderRegulamento();
    renderProvas();
    renderPremiados();
    initFromHash();
  });
})();
