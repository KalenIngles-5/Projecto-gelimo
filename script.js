 /* GELIMO GELADOS — script.js
   Índice:
   1  Configuração (edite aqui)        8  Família e ampliação
   2  Utilidades                       9  Carrinho (gaveta)
   3  Produtos e carrinho             10  Pedido por WhatsApp
   4  Catálogo, filtros e teclado     11  Efeitos de movimento
   5  Detalhe do produto             12  Navegação, topo e arranque
   6  Carrossel
   7  Animações de entrada e texto */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* ================= 1. CONFIGURAÇÃO (edite aqui) ================= */
  var CUR = "Kz";
  var WHATSAPP = "244933333333"; /* só dígitos, com indicativo do país */

  /* cada categoria: id, título, texto e abas [nome] */
  var S = [
    { id: "gelados", t: "Gelados", s: "Cones, potes, milkshakes, brownies, crepes e waffles.", tabs: [["Cones"], ["Potes"], ["Milkshakes"], ["Brownies"], ["Crepes"], ["Waffles"]] },
    { id: "sobremesas", t: "Sobremesas", s: "Bolos e pudins, em fatia ou inteiros.", tabs: [["Bolos"], ["Pudins"]] },
    { id: "salgados-doces", t: "Salgados e Doces", s: "Para um lanche rápido e delicioso.", tabs: [["Salgados"], ["Doces"]] },
    { id: "bebidas", t: "Bebidas", s: "Águas, sumos e refrigerantes.", tabs: [["Águas"], ["Sumos"], ["Refrigerantes"]] }
  ];

  /* produtos: [secção, aba, nome, descrição, preço, "desde"?, chave da foto] */
  var PR = [
    [0, 0, "Gelado de cone", "Gelado cremoso servido em cone, com sabor à escolha", 1500, 0, "0-0-1"],
    [0, 1, "Gelado de pote pequeno", "Gelado servido em copo individual", 2000, 0, "0-1-1"],
    [0, 1, "Gelado de pote grande", "Porção generosa de gelado com sabor à escolha", 3500, 0, "0-1-2"],
    [0, 2, "Milkshake", "Bebida cremosa preparada com leite e gelado", 3500, 0, "0-2-2"],
    [0, 3, "Brownie", "Bolo de chocolate húmido, intenso e macio", 2500, 0, "0-4-2"],
    [0, 4, "Crepe simples", "Massa fina e delicada, preparada na hora", 3000, 0, ""],
    [0, 4, "Crepe especial", "Crepe recheado com chocolate e acompanhamentos", 4500, 0, "0-5-1"],
    [0, 5, "Waffle", "Massa dourada e crocante, servida com cobertura", 3500, 0, ""],
    [0, 5, "Waffle especial", "Waffle com chocolate, fruta e acompanhamentos", 5000, 0, "0-3-1"],
    [1, 0, "Bolo (fatia)", "Fatia de bolo macio, com sabores variados", 2500, 0, "1-0-1"],
    [1, 0, "Bolo especial (fatia)", "Fatia de bolo recheado e decorado", 3500, 0, ""],
    [1, 0, "Bolo inteiro", "Bolo para partilhar, mediante tamanho e sabor", 18000, 1, "1-0-2"],
    [1, 1, "Pudim (fatia)", "Sobremesa cremosa de leite com calda de caramelo", 1500, 0, "1-1-1"],
    [1, 1, "Pudim inteiro", "Pudim tradicional para partilhar", 12000, 0, "1-1-2"],
    [2, 0, "Coxinha", "Salgado de massa macia com recheio de frango", 1000, 0, "2-0-2"],
    [2, 1, "Bola de Berlim", "Massa doce e fofa, recheada com creme", 1000, 0, "2-1-2"],
    [3, 0, "Água mineral 500 ml", "Água fresca e natural, ideal para acompanhar refeições", 500, 0, "4-2-1"],
    [3, 0, "Água mineral 1,5 L", "Água mineral em embalagem familiar", 1000, 0, ""],
    [3, 1, "Sumo natural 300 ml", "Sumo preparado com fruta fresca", 1500, 0, "4-1-2"],
    [3, 1, "Sumo natural 500 ml", "Sumo de fruta fresca em porção maior", 2500, 0, "4-1-1"],
    [3, 2, "Refrigerante 330 ml", "Bebida gaseificada servida fresca", 800, 0, "4-0-1"],
    [3, 2, "Refrigerante 1,5 L", "Bebida gaseificada em embalagem familiar", 2000, 0, ""]
  ];

  /* fotos dos produtos: chave da foto -> imagem */
  var O = {
    "0-0-1": { img: "images/img-d706652a.jpg" },
    "0-1-1": { img: "images/img-d8fa5836.jpg" },
    "0-2-2": { img: "images/img-1918ffa2.jpg" },
    "0-5-1": { img: "images/img-72c6280d.jpg" },
    "1-0-1": { img: "images/img-6fcc970c.jpg" },
    "1-1-1": { img: "images/img-8b6b4d32.jpg" },
    "4-0-1": { img: "images/img-44e68ece.jpg" },
    "4-2-1": { img: "images/img-a4a43cac.jpg" },
    "4-1-1": { img: "images/img-dfc06b26.jpg" },
    "1-0-2": { img: "images/img-2ac3d469.jpg" },
    "0-1-2": { img: "images/img-47603c91.jpg" },
    "2-1-2": { img: "images/img-85a5ea9d.jpg" },
    "1-1-2": { img: "images/img-1841b03c.jpg" },
    "4-1-2": { img: "images/img-9b524c20.jpg" },
    "0-3-1": { img: "images/img-8602d437.jpg" },
    "0-4-2": { img: "images/img-b16f4250.jpg" },
    "2-0-2": { img: "images/img-d3373299.jpg" }
  };

  /* destaques do carrossel: [foto, texto alternativo] */
  var SLIDES = [
    ["images/img-4021ece5.jpg", "Cones de gelado: baunilha, chocolate, morango, pistácio e caramelo salgado"],
    ["images/img-e2e016f2.jpg", "Sabores clássicos: cones, taças e copos de gelado"],
    ["images/img-dd84d814.jpg", "Nova coleção de sobremesas: pudim de leite, tarte tatin e bolo de chocolate"],
    ["images/img-0370a54b.jpg", "Taças especiais de gelado"],
    ["images/img-0f837f33.jpg", "Nova coleção de sobremesas: tiramisu, pavlova, brownie e milkshake"],
    ["images/img-38d9ad58.jpg", "Milkshakes especiais e taças de gelado"]
  ];

  /* fotos da família (caminhos das imagens) */
  var FAM = [
    "images/img-45f5d1c9.jpg",
    "images/img-1bb1e799.jpg",
    "images/img-7e4c4822.jpg",
    "images/img-de5109df.jpg",
    "images/img-97d7a2fe.jpg"
  ];
  /* ================================================================ */

  /* ================= 2. UTILIDADES ================= */
  var $ = function (id) { return document.getElementById(id); };
  var qsa = function (sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); };
  var REDUZIR = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var PONTEIRO_FINO = !!(window.matchMedia && window.matchMedia("(pointer: fine)").matches);
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }

  function money(n, desde) {
    if (n == null) return "[PREÇO]";
    return (desde ? "Desde " : "") + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (CUR ? " " + CUR : "");
  }

  function rolar(alvo, bloco) {
    if (!alvo) return;
    alvo.scrollIntoView({ behavior: REDUZIR ? "auto" : "smooth", block: bloco || "start" });
  }

  var armazem = {
    ler: function (k, d) {
      try {
        var v = localStorage.getItem(k);
        return v ? JSON.parse(v) : d;
      } catch (e) { return d; }
    },
    gravar: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* armazenamento indisponível */ }
    }
  };

  var toastT = null;
  function toast(msg) {
    var t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove("on"); }, 2200);
  }

  /* ================= 3. PRODUTOS E CARRINHO ================= */
  var P = PR.map(function (r, i) {
    var o = O[r[6]] || {};
    return {
      id: "p" + i,
      si: r[0],
      ti: r[1],
      cat: S[r[0]].tabs[r[1]][0],
      name: r[2],
      desc: r[3],
      price: r[4],
      desde: !!r[5],
      img: o.img || ""
    };
  });

  var porId = {};
  P.forEach(function (p) { porId[p.id] = p; });

  var carrinho = armazem.ler("gelimo_cart", {});
  Object.keys(carrinho).forEach(function (k) {
    if (!porId[k] || !(carrinho[k] > 0)) delete carrinho[k];
  });

  function qtd(id) {
    return carrinho[id] || 0;
  }

  function mudar(id, d) {
    var v = qtd(id) + d;
    if (v <= 0) delete carrinho[id];
    else carrinho[id] = v;
  }

  function totais() {
    var n = 0, t = 0, u = false, f = false;
    P.forEach(function (p) {
      var q = qtd(p.id);
      if (!q) return;
      n += q;
      if (p.price == null) u = true;
      else t += p.price * q;
      if (p.desde) f = true;
    });
    return { n: n, t: u ? null : t, f: f, u: u };
  }

  function guardar() {
    armazem.gravar("gelimo_cart", carrinho);
  }

  /* ================= 4. CATÁLOGO, FILTROS E TECLADO ================= */
  var act = S.map(function () { return -1; }); /* aba ativa por categoria (-1 = todas) */
  var modo = "catalogo";                       /* ordenação */
  var termo = "";                              /* pesquisa */

  function acoes(p) {
    var q = qtd(p.id);
    if (!q) {
      return '<button class="ad" type="button" data-a="' + p.id + '">Adicionar ao carrinho</button>' +
        '<button class="pview" type="button" data-v="' + p.id + '">Ver detalhes</button>';
    }
    return '<div class="qt" role="group" aria-label="Quantidade de ' + esc(p.name) + '">' +
      '<button type="button" data-m="' + p.id + '" aria-label="Diminuir">−</button>' +
      '<span aria-live="polite">' + q + '</span>' +
      '<button type="button" data-a="' + p.id + '" aria-label="Aumentar">+</button></div>';
  }

  function cartao(p) {
    var midia = p.img
      ? '<div class="pi on" data-v="' + p.id + '" role="img" aria-label="' + esc(p.name) + '" style="background-image:url(' + p.img + ')"></div>'
      : '<div class="pi vazia" aria-hidden="true"><span>' + esc(p.name.charAt(0)) + '</span></div>';
    return '<article class="pc reveal" data-id="' + p.id + '">' + midia +
      '<div class="pb"><small>' + esc(p.cat) + '</small><h3>' + esc(p.name) + '</h3><p>' + esc(p.desc) + '</p>' +
      '<div class="pr">' + money(p.price, p.desde) + '</div>' +
      '<div class="pact">' + acoes(p) + '</div></div></article>';
  }

  function filtrar(i) {
    var a = act[i], t = termo.toLowerCase();
    var lista = P.filter(function (p) {
      if (p.si !== i) return false;
      if (a >= 0 && p.ti !== a) return false;
      if (t && (p.name + " " + p.desc + " " + p.cat).toLowerCase().indexOf(t) < 0) return false;
      return true;
    });
    if (modo === "menor") lista.sort(function (x, y) { return x.price - y.price; });
    if (modo === "maior") lista.sort(function (x, y) { return y.price - x.price; });
    return lista;
  }

  function sec(i) {
    var a = act[i];
    var abas = ["Todos"].concat(S[i].tabs.map(function (t) { return t[0]; }));
    $("t" + i).innerHTML = abas.map(function (c, k) {
      var v = k - 1;
      return '<button type="button" aria-pressed="' + (v === a) + '" data-s="' + i + '" data-t="' + v + '">' + esc(c) + '</button>';
    }).join("");
    var g = $("g" + i), lista = filtrar(i);
    g.innerHTML = lista.length
      ? lista.map(cartao).join("")
      : '<p class="vazio">Nenhum produto encontrado. Tente outra pesquisa.</p>';
    qsa(".pc", g).forEach(function (el, k) {
      el.style.setProperty("--d", (k * 60) + "ms");
    });
    observar(g);
    atualizarContagem();
  }

  function todas() {
    S.forEach(function (c, i) { sec(i); });
  }

  function atualizarContagem() {
    var el = $("contagem");
    if (!el) return;
    var n = 0;
    S.forEach(function (c, i) { n += filtrar(i).length; });
    el.textContent = n === P.length ? P.length + " produtos no catálogo" : n + " de " + P.length + " produtos";
  }

  /* atualiza só os botões dos cartões (não recria a grelha, assim não há saltos) */
  function atualizarAcoes() {
    qsa(".pc[data-id]").forEach(function (el) {
      var p = porId[el.getAttribute("data-id")];
      var caixa = el.querySelector(".pact");
      if (p && caixa) caixa.innerHTML = acoes(p);
    });
  }

  /* navegação por setas nas abas de categoria */
  function teclasAbas(e) {
    var b = e.target.closest(".tabs button");
    if (!b) return;
    var grupo = b.parentElement;
    var botoes = qsa("button", grupo);
    var k = botoes.indexOf(b);
    var novo = null;
    if (e.key === "ArrowRight") novo = botoes[(k + 1) % botoes.length];
    if (e.key === "ArrowLeft") novo = botoes[(k - 1 + botoes.length) % botoes.length];
    if (e.key === "Home") novo = botoes[0];
    if (e.key === "End") novo = botoes[botoes.length - 1];
    if (novo) {
      e.preventDefault();
      novo.focus();
      novo.click();
    }
  }

  function montarCatalogo() {
    $("cats").innerHTML =
      '<div class="qn-wrap"><nav class="qn" id="produtos" aria-label="Catálogos">' +
      '<span class="qn-ind" id="qnInd" aria-hidden="true"></span>' +
      S.map(function (c) { return '<a href="#' + c.id + '">' + esc(c.t) + '</a>'; }).join("") +
      '</nav></div>' +
      '<div class="toolbar">' +
      '<label class="busca"><span class="sr">Procurar produto</span>' +
      '<span class="busca-ic" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></span>' +
      '<input id="busca" type="search" placeholder="Procurar sabor ou produto" autocomplete="off"></label>' +
      '<label class="ord"><span class="sr">Ordenar produtos</span>' +
      '<select id="ordem">' +
      '<option value="catalogo">Ordem do catálogo</option>' +
      '<option value="menor">Preço: menor primeiro</option>' +
      '<option value="maior">Preço: maior primeiro</option>' +
      '</select></label>' +
      '<p class="contagem" id="contagem" aria-live="polite"></p>' +
      '</div>' +
      S.map(function (c, i) {
        return '<section class="shop' + (i % 2 ? ' alt' : '') + '" id="' + c.id + '" aria-labelledby="h-' + c.id + '">' +
          '<h2 id="h-' + c.id + '">' + esc(c.t) + '</h2>' +
          '<p>' + esc(c.s) + '</p>' +
          (i ? '' : slider()) +
          '<div class="tabs" id="t' + i + '" role="group" aria-label="Categorias de ' + esc(c.t) + '"></div>' +
          '<div class="pg" id="g' + i + '"></div></section>';
      }).join("");
  }

  function ligarFiltros() {
    var cats = $("cats");
    cats.addEventListener("input", function (e) {
      if (e.target.id === "busca") {
        termo = e.target.value.trim();
        todas();
      }
    });
    cats.addEventListener("change", function (e) {
      if (e.target.id === "ordem") {
        modo = e.target.value;
        todas();
      }
    });
    cats.addEventListener("keydown", teclasAbas);
  }

  /* ================= 5. DETALHE DO PRODUTO ================= */
  var qv = $("qv");
  var qvLista = [];
  var qvIdx = 0;
  var qvAberto = false;
  var toqueQV = null;

  function mostrarQV() {
    var p = qvLista[qvIdx];
    if (!p) return;
    $("qv-media").style.backgroundImage = p.img ? "url(" + p.img + ")" : "none";
    $("qv-media").style.background = p.img ? "" : "linear-gradient(135deg, var(--pink-bg), var(--pink-soft))";
    $("qv-cat").textContent = p.cat;
    $("qv-t").textContent = p.name;
    $("qv-desc").textContent = p.desc;
    $("qv-price").textContent = money(p.price, p.desde);
    $("qv-cont").textContent = (qvIdx + 1) + " / " + qvLista.length;
    $("qv-prev").disabled = qvLista.length < 2;
    $("qv-next").disabled = qvLista.length < 2;
    atualizarQV();
  }

  function atualizarQV() {
    if (!qvAberto) return;
    var p = qvLista[qvIdx];
    if (p) $("qv-act").innerHTML = acoes(p);
  }

  function abrirQV(id) {
    var p = porId[id];
    if (!p) return;
    qvLista = filtrar(p.si);
    qvIdx = Math.max(0, qvLista.indexOf(p));
    mostrarQV();
    if (!qv.open) qv.showModal();
    qvAberto = true;
    setTimeout(function () { $("qv-x").focus(); }, 40);
  }

  function passoQV(d) {
    if (qvLista.length < 2) return;
    qvIdx = (qvIdx + d + qvLista.length) % qvLista.length;
    mostrarQV();
  }

  function ligarQV() {
    $("qv-x").addEventListener("click", function () { qv.close(); });
    $("qv-prev").addEventListener("click", function () { passoQV(-1); });
    $("qv-next").addEventListener("click", function () { passoQV(1); });
    qv.addEventListener("click", function (e) { if (e.target === qv) qv.close(); });
    qv.addEventListener("close", function () { qvAberto = false; });

    qv.addEventListener("touchstart", function (e) { toqueQV = e.touches[0].clientX; }, { passive: true });
    qv.addEventListener("touchend", function (e) {
      if (toqueQV == null) return;
      var dx = e.changedTouches[0].clientX - toqueQV;
      toqueQV = null;
      if (Math.abs(dx) > 60) passoQV(dx < 0 ? 1 : -1);
    });
  }

  /* ================= 6. CARROSSEL ================= */
  function slider() {
    return '<div class="sl" role="region" aria-roledescription="carrossel" aria-label="Destaques do catálogo">' +
      '<div class="sv" id="sv">' +
      '<div class="st" id="st" tabindex="0">' +
      SLIDES.map(function (s, i) {
        return '<img src="' + s[0] + '" alt="' + esc(s[1]) + '"' + (i ? ' loading="lazy"' : '') + '>';
      }).join("") +
      '</div>' +
      '<button class="sb p" type="button" id="sp" aria-label="Anterior">‹</button>' +
      '<button class="sb n" type="button" id="sn" aria-label="Seguinte">›</button>' +
      '<div class="sprog" aria-hidden="true"><i id="sprog"></i></div>' +
      '<span class="scount" id="scount" aria-live="polite"></span>' +
      '</div>' +
      '<div class="sd" id="sd">' +
      SLIDES.map(function (s, i) {
        return '<button type="button" data-i="' + i + '" aria-label="Imagem ' + (i + 1) + '"></button>';
      }).join("") +
      '</div></div>';
  }

  function iniciarCarrossel() {
    var st = $("st");
    if (!st) return;

    var n = SLIDES.length, atual = -1, intervalo = null, emVista = true, pausaToque = null;
    var ATRASO = 5500;
    var prog = $("sprog"), contagem = $("scount"), sd = $("sd"), sv = $("sv");

    function corrente() {
      return Math.round(st.scrollLeft / Math.max(st.clientWidth, 1)) || 0;
    }

    function ir(i, suave) {
      i = (i + n) % n;
      st.scrollTo({ left: i * st.clientWidth, behavior: (REDUZIR || suave === false) ? "auto" : "smooth" });
    }

    function reiniciarProgresso() {
      prog.classList.remove("run");
      void prog.offsetWidth;
      if (!REDUZIR) prog.classList.add("run");
    }

    function mostrar(i) {
      if (i === atual) return;
      atual = i;
      qsa("button", sd).forEach(function (b, k) { b.setAttribute("aria-current", String(k === i)); });
      contagem.textContent = (i + 1) + " / " + n;
      reiniciarProgresso();
    }

    function pausado() {
      return !emVista || document.hidden || sv.classList.contains("pausado");
    }

    function arrancar() {
      clearInterval(intervalo);
      if (REDUZIR) return;
      intervalo = setInterval(function () {
        if (!pausado()) ir(corrente() + 1);
      }, ATRASO);
      reiniciarProgresso();
    }

    $("sp").addEventListener("click", function () { ir(corrente() - 1); arrancar(); });
    $("sn").addEventListener("click", function () { ir(corrente() + 1); arrancar(); });
    sd.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (b) {
        ir(+b.getAttribute("data-i"));
        arrancar();
      }
    });

    st.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { ir(corrente() + 1); arrancar(); }
      if (e.key === "ArrowLeft") { ir(corrente() - 1); arrancar(); }
    });

    var raf = 0;
    st.addEventListener("scroll", function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { mostrar(corrente()); });
    }, { passive: true });

    /* ao redimensionar a janela, a imagem atual continua centrada */
    window.addEventListener("resize", function () {
      ir(atual < 0 ? 0 : atual, false);
    });

    /* pausa com o rato, com o toque e com o foco */
    sv.addEventListener("pointerenter", function () { sv.classList.add("pausado"); });
    sv.addEventListener("pointerleave", function () { sv.classList.remove("pausado"); });
    sv.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "touch") return;
      sv.classList.add("pausado");
      clearTimeout(pausaToque);
      pausaToque = setTimeout(function () { sv.classList.remove("pausado"); }, 3500);
    });
    sv.addEventListener("focusin", function () { sv.classList.add("pausado"); });
    sv.addEventListener("focusout", function () { sv.classList.remove("pausado"); });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        emVista = es[0].isIntersecting;
      }, { threshold: 0.4 }).observe(sv);
    }

    mostrar(0);
    arrancar();
  }

  /* ================= 7. ANIMAÇÕES DE ENTRADA E TEXTO ================= */
  var io = ("IntersectionObserver" in window)
    ? new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add(e.target.classList.contains("split") ? "go" : "in");
          io.unobserve(e.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
    : null;

  function observar(raiz) {
    qsa(".reveal:not(.in), .split:not(.go)", raiz || document).forEach(function (el) {
      if (io) io.observe(el);
      else el.classList.add(el.classList.contains("split") ? "go" : "in");
    });
  }

  /* separa cada letra num <span> para animar uma a uma */
  function separarLetras() {
    qsa("[data-split]").forEach(function (el) {
      var txt = el.textContent;
      el.textContent = "";
      el.classList.add("split");
      var i = 0;
      Array.prototype.forEach.call(txt, function (c) {
        var s = document.createElement("span");
        s.className = "lt";
        s.textContent = c === " " ? " " : c;
        s.style.setProperty("--d", (i * 55) + "ms");
        el.appendChild(s);
        i++;
      });
    });
  }

  /* textos do cabeçalho (HTML), letra a letra; o leitor de ecrã lê o texto completo */
  function separarHero() {
    var atraso = 0;
    qsa("[data-letras]").forEach(function (el) {
      var txt = el.textContent.trim();
      el.textContent = "";
      var sr = document.createElement("span");
      sr.className = "sr";
      sr.textContent = txt;
      el.appendChild(sr);
      Array.prototype.forEach.call(txt, function (c, i) {
        var s = document.createElement("span");
        s.className = "lt";
        s.setAttribute("aria-hidden", "true");
        s.textContent = c === " " ? " " : c;
        s.style.setProperty("--d", (atraso + i * 55) + "ms");
        el.appendChild(s);
      });
      atraso += txt.length * 55 + 120;
    });
  }

  /* move um indicador (pílula) para cima de um elemento dentro do seu contentor */
  function moverIndicador(el, ind, pai) {
    if (!el || !ind || !pai) return;
    var a = el.getBoundingClientRect(), p = pai.getBoundingClientRect();
    ind.style.left = (a.left - p.left + pai.scrollLeft) + "px";
    ind.style.top = (a.top - p.top) + "px";
    ind.style.width = a.width + "px";
    ind.style.height = a.height + "px";
    ind.style.opacity = "1";
  }

  /* cabeçalho: entrada animada, reação ao rato e ao scroll */
  function ligarHero() {
    var h = $("inicio");
    if (!h) return;

    if (PONTEIRO_FINO && !REDUZIR) {
      h.addEventListener("pointermove", function (e) {
        var r = h.getBoundingClientRect();
        h.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        h.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
      h.addEventListener("pointerleave", function () {
        h.style.setProperty("--px", "0");
        h.style.setProperty("--py", "0");
      });
    }

    if (!REDUZIR) {
      var pend = false;
      window.addEventListener("scroll", function () {
        if (pend) return;
        pend = true;
        requestAnimationFrame(function () {
          pend = false;
          h.style.setProperty("--sy", (Math.min(window.scrollY, 900) * 0.3).toFixed(1));
        });
      }, { passive: true });
    }

    /* dois passos de animação para o navegador pintar o estado inicial primeiro */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { h.classList.add("play"); });
    });
  }

  /* menu principal: indicador deslizante, estado ao rolar, dropdown e menu do telemóvel */
  function ligarMenu() {
    var nav = $("nav"), ind = $("navInd"), navLinks = document.querySelector(".nav-links");
    var itens = qsa(".nav-links > a, .drop-btn");
    var ativo = null;
    var mapa = { inicio: "inicio", produtos: "catalogo", sabor: "sabores", contacto: "contacto" };

    itens.forEach(function (el) {
      el.addEventListener("pointerenter", function () { moverIndicador(el, ind, navLinks); });
      el.addEventListener("focus", function () { moverIndicador(el, ind, navLinks); });
    });
    navLinks.addEventListener("pointerleave", function () {
      if (ativo) moverIndicador(ativo, ind, navLinks);
      else ind.style.opacity = "0";
    });

    if ("IntersectionObserver" in window) {
      var spy = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var nome = Object.keys(mapa).filter(function (k) { return mapa[k] === e.target.id; })[0];
          var el = nome ? document.querySelector('[data-nav="' + nome + '"]') : null;
          if (!el) return;
          itens.forEach(function (x) { x.classList.toggle("ativo", x === el); });
          ativo = el;
          moverIndicador(el, ind, navLinks);
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(mapa).forEach(function (k) {
        var s = $(mapa[k]);
        if (s) spy.observe(s);
      });
    }

    /* sombra e fundo do menu depois de descer a página */
    var pend = false;
    function estado() {
      pend = false;
      nav.classList.toggle("scrolled", window.scrollY > 40);
    }
    window.addEventListener("scroll", function () {
      if (!pend) {
        pend = true;
        requestAnimationFrame(estado);
      }
    }, { passive: true });
    estado();

    /* dropdown de produtos (rato, toque e teclado) */
    var drop = $("drop"), dropBtn = $("dropBtn");
    function fecharDrop() {
      drop.classList.remove("open");
      dropBtn.setAttribute("aria-expanded", "false");
    }
    dropBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var abre = !drop.classList.contains("open");
      drop.classList.toggle("open", abre);
      dropBtn.setAttribute("aria-expanded", String(abre));
    });
    qsa("#dropMenu a").forEach(function (a) { a.addEventListener("click", fecharDrop); });
    document.addEventListener("click", function (e) {
      if (!drop.contains(e.target)) fecharDrop();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") fecharDrop();
    });

    /* menu de ecrã inteiro no telemóvel */
    var burger = $("burger"), mm = $("mmenu");
    qsa("#mmenu li a").forEach(function (a, i) { a.style.setProperty("--i", i); });
    function menu(abre) {
      mm.classList.toggle("aberto", abre);
      mm.setAttribute("aria-hidden", String(!abre));
      burger.setAttribute("aria-expanded", String(abre));
      burger.setAttribute("aria-label", abre ? "Fechar menu" : "Abrir menu");
      document.body.classList.toggle("travado", abre);
    }
    burger.addEventListener("click", function () { menu(!mm.classList.contains("aberto")); });
    qsa("#mmenu a").forEach(function (a) { a.addEventListener("click", function () { menu(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mm.classList.contains("aberto")) menu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 980 && mm.classList.contains("aberto")) menu(false);
      if (ativo) moverIndicador(ativo, ind, navLinks);
    });
  }

  /* ================= 8. FAMÍLIA E AMPLIAÇÃO ================= */
  var dlg = $("fdlg"), grade = $("fg"), lb = $("lb"), lbImg = $("lbimg"), lbCont = $("lbc");
  var fotos = FAM.filter(Boolean);
  var idxLb = 0;
  var toqueX = null;

  function montarFamilia() {
    if (!fotos.length) {
      grade.innerHTML = '<p class="vazio">Em breve, fotos da nossa família.</p>';
      return;
    }
    grade.innerHTML = fotos.map(function (src, i) {
      return '<button type="button" class="fcell" data-i="' + i + '" data-n="Foto ' + (i + 1) + '" style="--d:' + (i * 70) + 'ms;background-image:url(' + src + ')" aria-label="Ampliar foto ' + (i + 1) + '"></button>';
    }).join("");
  }

  function mostrarLb() {
    lbImg.src = fotos[idxLb];
    lbImg.alt = "Família na Gelimo, foto " + (idxLb + 1);
    lbCont.textContent = (idxLb + 1) + " / " + fotos.length;
  }

  function abrirLb(i) {
    idxLb = i;
    mostrarLb();
    lb.classList.add("on");
    lb.setAttribute("aria-hidden", "false");
    $("lbfechar").focus();
  }

  function fecharLb() {
    lb.classList.remove("on");
    lb.setAttribute("aria-hidden", "true");
  }

  function passoLb(d) {
    idxLb = (idxLb + d + fotos.length) % fotos.length;
    mostrarLb();
  }

  function abrirFamilia() {
    if (!dlg.open) dlg.showModal();
  }

  function ligarFamilia() {
    $("fbtn").addEventListener("click", abrirFamilia);
    qsa('a[href="#galeria"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        abrirFamilia();
      });
    });
    grade.addEventListener("pointermove", function (e) {
      var c = e.target.closest(".fcell");
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      c.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    });
    grade.addEventListener("click", function (e) {
      var c = e.target.closest(".fcell");
      if (c) abrirLb(+c.getAttribute("data-i"));
    });
    $("fx").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", fecharLb);
    $("lbfechar").addEventListener("click", fecharLb);
    $("lbp").addEventListener("click", function () { passoLb(-1); });
    $("lbn").addEventListener("click", function () { passoLb(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) fecharLb(); });
    lb.addEventListener("touchstart", function (e) { toqueX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (toqueX == null) return;
      var dx = e.changedTouches[0].clientX - toqueX;
      toqueX = null;
      if (Math.abs(dx) > 40) passoLb(dx < 0 ? 1 : -1);
    });
  }

  /* um pontinho sai do botão e voa até ao carrinho */
  function voar(origem) {
    var alvo = $("cb");
    if (REDUZIR || !origem || !alvo) return;
    var a = origem.getBoundingClientRect(), b = alvo.getBoundingClientRect();
    var p = document.createElement("span");
    p.className = "voo";
    p.style.left = (a.left + a.width / 2 - 8) + "px";
    p.style.top = (a.top + a.height / 2 - 8) + "px";
    document.body.appendChild(p);
    requestAnimationFrame(function () {
      p.style.transform = "translate(" + (b.left + b.width / 2 - a.left - a.width / 2) + "px, " +
        (b.top + b.height / 2 - a.top - a.height / 2) + "px) scale(.4)";
      p.style.opacity = "0";
    });
    setTimeout(function () { p.remove(); }, 800);
  }

  /* ================= 9. GAVETA DO CARRINHO ================= */
  var ultimoFoco = null;
  var ultimoN = -1;

  function mostrarFormulario() {
    $("fm").hidden = false;
    $("cf").hidden = true;
  }

  function atualizarCarrinho() {
    var t = totais();
    var cn = $("cn");
    cn.textContent = t.n;
    if (ultimoN !== -1 && t.n !== ultimoN) {
      $("cb").classList.remove("bump");
      void $("cb").offsetWidth;
      $("cb").classList.add("bump");
    }
    ultimoN = t.n;

    var linhas = P.filter(function (p) { return qtd(p.id) > 0; }).map(function (p) {
      var q = qtd(p.id);
      return '<div class="li">' +
        '<div class="li-info"><b>' + esc(p.name) + '</b><small>' + money(p.price) + ' cada</small></div>' +
        '<span class="li-sub">' + (p.price == null ? "—" : money(p.price * q, p.desde)) + '</span>' +
        '<div class="qt"><button type="button" data-m="' + p.id + '" aria-label="Diminuir">−</button>' +
        '<span>' + q + '</span>' +
        '<button type="button" data-a="' + p.id + '" aria-label="Aumentar">+</button></div>' +
        '<button type="button" class="rm" data-r="' + p.id + '" aria-label="Remover ' + esc(p.name) + '">×</button>' +
        '</div>';
    }).join("");

    $("dl").innerHTML = linhas ||
      '<div class="vazio-c"><p>O seu carrinho está vazio.</p><button type="button" class="ad" id="irCat">Ver produtos</button></div>';
    $("tot").textContent = t.n ? (t.u ? "A definir" : money(t.t, t.f)) : "—";
    $("clr").hidden = !t.n;
    $("cnt-txt").textContent = t.n ? t.n + (t.n === 1 ? " item" : " itens") : "";
  }

  function abrirCarrinho(v) {
    var dr = $("dr");
    dr.classList.toggle("on", v);
    $("sh").classList.toggle("on", v);
    dr.setAttribute("aria-hidden", String(!v));
    document.body.classList.toggle("travado", v);
    if (v) {
      ultimoFoco = document.activeElement;
      mostrarFormulario();
      atualizarCarrinho();
      setTimeout(function () { $("cx").focus(); }, 60);
    } else if (ultimoFoco && ultimoFoco.focus) {
      ultimoFoco.focus();
    }
  }

  function focaveis() {
    return qsa("button:not([hidden]), input, textarea, a[href], select", $("dr")).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function atualizar() {
    atualizarAcoes();
    atualizarCarrinho();
    atualizarQV();
    atualizarContagem();
    guardar();
  }

  function ligarCarrinho() {
    $("cb").addEventListener("click", function () { abrirCarrinho(true); });
    $("cx").addEventListener("click", function () { abrirCarrinho(false); });
    $("sh").addEventListener("click", function () { abrirCarrinho(false); });
  }

  /* ================= 10. PEDIDO POR WHATSAPP ================= */
  function enviarPedido(e) {
    e.preventDefault();
    var t = totais(), ok = $("ok"), nm = $("nm"), tl = $("tl");
    var ob = $("ob").value.trim();
    ok.textContent = "";
    nm.classList.remove("erro");
    tl.classList.remove("erro");

    if (!t.n) {
      ok.textContent = "Adicione pelo menos um produto.";
      return;
    }
    if (!nm.value.trim()) {
      ok.textContent = "Indique o seu nome.";
      nm.classList.add("erro");
      nm.focus();
      return;
    }
    if (tl.value.replace(/\D/g, "").length < 8) {
      ok.textContent = "Indique um telefone válido.";
      tl.classList.add("erro");
      tl.focus();
      return;
    }

    var linhas = P.filter(function (p) { return qtd(p.id) > 0; }).map(function (p) {
      var q = qtd(p.id);
      return "• " + q + "x " + p.name + (p.price == null ? "" : " — " + money(p.price * q, p.desde));
    });
    var total = t.u ? "a definir" : money(t.t, t.f);
    var msg = "*Novo pedido — GELIMO GELADOS*\n\n" + linhas.join("\n") +
      "\n\n*Total: " + total + "*\n\n*Nome:* " + nm.value.trim() +
      "\n*Telefone:* " + tl.value.trim() +
      (ob ? "\n*Morada/observações:* " + ob : "");

    $("rs").textContent = msg.replace(/\*/g, "");
    $("wl").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
    $("ok2").textContent = "";
    $("fm").hidden = true;
    $("cf").hidden = false;
    $("wl").focus();
  }

  function copiarPedido() {
    var txt = $("rs").textContent, out = $("ok2");
    function ok() {
      out.textContent = "Pedido copiado.";
      toast("Pedido copiado");
    }
    function falha() {
      out.textContent = "Não foi possível copiar. Selecione o texto acima.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, falha);
    else falha();
  }

  function ligarPedido() {
    $("fm").addEventListener("submit", enviarPedido);
    $("cp").addEventListener("click", copiarPedido);
    $("ed").addEventListener("click", function () {
      mostrarFormulario();
      $("ok").textContent = "";
      $("nm").focus();
    });
    $("fm").addEventListener("input", function (e) {
      if (e.target.classList) e.target.classList.remove("erro");
    });
  }

  /* ================= 11. EFEITOS DE MOVIMENTO ================= */

  /* barra de progresso no topo conforme o scroll */
  function ligarProgresso() {
    var barra = $("progresso");
    var pendente = false;
    function atualizar() {
      pendente = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var k = max > 0 ? window.scrollY / max : 0;
      barra.style.transform = "scaleX(" + k.toFixed(4) + ")";
    }
    window.addEventListener("scroll", function () {
      if (!pendente) {
        pendente = true;
        requestAnimationFrame(atualizar);
      }
    }, { passive: true });
    atualizar();
  }

  /* emblema do rodapé acompanha o scroll */
  function ligarParalaxe() {
    if (REDUZIR) return;
    var e = $("emblema");
    var pendente = false;
    window.addEventListener("scroll", function () {
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(function () {
        pendente = false;
        var r = e.getBoundingClientRect();
        var meio = window.innerHeight / 2;
        var dist = (r.top + r.height / 2) - meio;
        e.style.setProperty("--py", (dist * -0.08).toFixed(1) + "px");
      });
    }, { passive: true });
  }

  /* inclinação 3D e luz que segue o rato (só com rato) */
  function ligarInclinacao() {
    if (REDUZIR || !PONTEIRO_FINO) return;
    qsa(".cd, .pc, .cc").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        if (c.classList.contains("cd")) {
          c.style.transform = "perspective(800px) rotateX(" + ((0.5 - y) * 7).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 9).toFixed(2) + "deg) translateY(-4px)";
        }
      });
      c.addEventListener("pointerleave", function () {
        c.style.transform = "";
      });
    });
  }

  /* botões seguem ligeiramente o rato */
  function ligarMagnetismo() {
    if (REDUZIR || !PONTEIRO_FINO) return;
    qsa(".btn-main, .btn-ghost").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2);
        var y = e.clientY - (r.top + r.height / 2);
        b.style.translate = (x * 0.12).toFixed(1) + "px " + (y * 0.2).toFixed(1) + "px";
      });
      b.addEventListener("pointerleave", function () {
        b.style.translate = "";
      });
    });
  }

  /* onda de luz ao clicar nos botões */
  function ligarOndas() {
    if (REDUZIR) return;
    document.addEventListener("pointerdown", function (e) {
      var b = e.target.closest(".btn, .ad, .ol, .bt, .cb, .fb2");
      if (!b) return;
      var r = b.getBoundingClientRect();
      var d = Math.max(r.width, r.height);
      var s = document.createElement("span");
      s.className = "ripple";
      s.style.width = s.style.height = d + "px";
      s.style.left = (e.clientX - r.left - d / 2) + "px";
      s.style.top = (e.clientY - r.top - d / 2) + "px";
      if (getComputedStyle(b).position === "static") b.style.position = "relative";
      b.appendChild(s);
      setTimeout(function () { s.remove(); }, 650);
    });
  }

  /* o vídeo pausa quando sai do ecrã */
  function ligarVideoAuto() {
    var v = $("gv");
    if (!v || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting && !v.paused) v.pause();
    }, { threshold: 0.2 }).observe(v);
  }

  /* ================= 12. VÍDEO, NAVEGAÇÃO, TOPO E ARRANQUE ================= */
  function ligarVideo() {
    var v = $("gv"), b = $("vplay"), caixa = $("vbox");
    if (!v || !b) return;

    function alternar() {
      if (v.paused) v.play().catch(function () {});
      else v.pause();
    }

    b.addEventListener("click", alternar);
    v.addEventListener("click", function () { if (!v.paused) v.pause(); });
    v.addEventListener("play", function () { caixa.classList.add("tocando"); });
    v.addEventListener("pause", function () { caixa.classList.remove("tocando"); });
    v.addEventListener("ended", function () { caixa.classList.remove("tocando"); });

    $("verVideo").addEventListener("click", function () {
      rolar(v, "center");
      v.play().catch(function () {});
    });
  }

  /* barra de categorias: pílula deslizante e categoria atual conforme o scroll */
  function ligarNavegacao() {
    var qn = document.querySelector(".qn");
    if (!qn) return;
    var qnInd = $("qnInd");
    var ativoQn = null;

    function marcarQn(a) {
      if (!a) return;
      qsa("a", qn).forEach(function (x) {
        if (x === a) x.setAttribute("aria-current", "true");
        else x.removeAttribute("aria-current");
      });
      ativoQn = a;
      moverIndicador(a, qnInd, qn);
      if (qn.scrollWidth > qn.clientWidth) {
        qn.scrollTo({ left: a.offsetLeft - (qn.clientWidth - a.offsetWidth) / 2, behavior: REDUZIR ? "auto" : "smooth" });
      }
    }

    qsa("a", qn).forEach(function (a) {
      a.addEventListener("click", function () { marcarQn(a); });
    });
    window.addEventListener("resize", function () { moverIndicador(ativoQn, qnInd, qn); });
    marcarQn(qn.querySelector("a"));

    if (!("IntersectionObserver" in window)) return;
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        marcarQn(qn.querySelector('a[href="#' + e.target.id + '"]'));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    qsa(".shop").forEach(function (s) { obs.observe(s); });
  }

  function ligarTopo() {
    var tp = $("topo");
    window.addEventListener("scroll", function () {
      tp.classList.toggle("on", window.scrollY > 700);
    }, { passive: true });
    tp.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: REDUZIR ? "auto" : "smooth" });
    });
  }

  /* abre a secção indicada no endereço (#produtos, #gelados…) depois de o catálogo existir */
  /* ao abrir ou recarregar a página, começa sempre no topo; o # antigo do endereço é retirado.
     Os links dentro da página (menu, categorias) continuam a rolar normalmente. */
  function irParaEndereco() {
    if (history.scrollRestoration) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (location.hash && history.replaceState) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  /* cliques (delegação): abas, adicionar, quantidade, remover, detalhe, carrinho */
  function ligarCliques() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("button, .pi[data-v]");
      if (!b) return;

      if (b.hasAttribute("data-v")) {
        abrirQV(b.getAttribute("data-v"));
        return;
      }
      if (b.hasAttribute("data-abrir-carrinho")) {
        abrirCarrinho(true);
        return;
      }
      if (b.hasAttribute("data-s")) {
        act[+b.getAttribute("data-s")] = +b.getAttribute("data-t");
        sec(+b.getAttribute("data-s"));
        return;
      }
      if (b.hasAttribute("data-a")) {
        voar(b);
        mudar(b.getAttribute("data-a"), 1);
        atualizar();
        toast("Adicionado ao carrinho");
        return;
      }
      if (b.hasAttribute("data-m")) {
        mudar(b.getAttribute("data-m"), -1);
        atualizar();
        return;
      }
      if (b.hasAttribute("data-r")) {
        delete carrinho[b.getAttribute("data-r")];
        atualizar();
        return;
      }
      if (b.id === "clr") {
        Object.keys(carrinho).forEach(function (k) { delete carrinho[k]; });
        atualizar();
        return;
      }
      if (b.id === "irCat") {
        abrirCarrinho(false);
        rolar($("produtos"), "start");
      }
    });
  }

  /* teclado global: Escape fecha ampliação, detalhe ou carrinho; Tab fica dentro da gaveta */
  function ligarTeclado() {
    document.addEventListener("keydown", function (e) {
      if (lb.classList.contains("on")) {
        if (e.key === "Escape") { e.preventDefault(); fecharLb(); }
        else if (e.key === "ArrowRight") passoLb(1);
        else if (e.key === "ArrowLeft") passoLb(-1);
        return;
      }
      if (qv.open) {
        if (e.key === "ArrowRight") passoQV(1);
        if (e.key === "ArrowLeft") passoQV(-1);
        return;
      }
      if (e.key === "Escape" && $("dr").classList.contains("on")) {
        abrirCarrinho(false);
        return;
      }
      if (e.key === "Tab" && $("dr").classList.contains("on")) {
        var lista = focaveis();
        if (!lista.length) return;
        var primeiro = lista[0], ultimo = lista[lista.length - 1];
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primeiro.focus();
        }
      }
    });
  }

  function iniciar() {
    montarCatalogo();
    separarLetras();
    todas();
    atualizarCarrinho();
    guardar();

    ligarCliques();
    ligarTeclado();
    ligarFiltros();
    ligarCarrinho();
    ligarPedido();
    ligarFamilia();
    ligarQV();
    montarFamilia();

    iniciarCarrossel();
    ligarVideo();
    ligarVideoAuto();

    separarHero();
    ligarMenu();
    ligarHero();

    observar(document);
    ligarInclinacao();
    ligarMagnetismo();
    ligarOndas();
    ligarProgresso();
    ligarParalaxe();
    ligarNavegacao();
    ligarTopo();
    irParaEndereco();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();