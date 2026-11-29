(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var config = window.OFERTAS_CONFIG || {};
  var offers = Array.isArray(window.OFERTAS) ? window.OFERTAS : [];

  /* ---------------------------------------------------------
     Menu mobile
     --------------------------------------------------------- */

  var menuToggle = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("menu-mobile");
  var header = document.querySelector(".site-header");
  var menuOpen = false;

  var setMenu = function (open) {
    if (!menuToggle || !mobileMenu) {
      return;
    }

    menuOpen = open;
    mobileMenu.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");

    var label = menuToggle.querySelector("span");
    if (label) {
      label.textContent = open ? "Fechar" : "Menu";
    }
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      setMenu(!menuOpen);
    });

    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenu(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (menuOpen && header && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuOpen) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && menuOpen) {
        setMenu(false);
      }
    });
  }

  /* ---------------------------------------------------------
     Links gerais de WhatsApp e Telegram
     --------------------------------------------------------- */

  if (config.whatsappGeral) {
    document.querySelectorAll("[data-wa-geral]").forEach(function (link) {
      link.href = config.whatsappGeral;
    });
  }

  if (config.telegramGeral) {
    document.querySelectorAll("[data-tg-geral]").forEach(function (link) {
      link.href = config.telegramGeral;
    });
  }

  /* ---------------------------------------------------------
     Ofertas
     --------------------------------------------------------- */

  var money = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  var escapeHTML = function (value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  };

  var formatMoney = function (value) {
    return money.format(Number(value) || 0);
  };

  var discountOf = function (offer) {
    if (!offer.precoDe || !offer.precoPor || offer.precoPor >= offer.precoDe) {
      return 0;
    }

    return Math.round((1 - offer.precoPor / offer.precoDe) * 100);
  };

  var savingsOf = function (offer) {
    return Math.max(0, Number(offer.precoDe || 0) - Number(offer.precoPor || 0));
  };

  var offerLink = function (offer) {
    return escapeHTML(offer.link || "#ofertas");
  };

  var offerWhatsApp = function (offer) {
    return escapeHTML(offer.whatsapp || config.whatsappGeral || "#");
  };

  var imageMarkup = function (offer, eager) {
    if (!offer.imagem) {
      return "";
    }

    return (
      '<img class="offer-image" src="' +
      escapeHTML(offer.imagem) +
      '" alt="' +
      escapeHTML(offer.titulo + ", " + offer.loja) +
      '" width="500" height="500" ' +
      (eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"') +
      ' decoding="async">'
    );
  };

  var offerCard = function (offer, index) {
    var d = discountOf(offer);
    var save = savingsOf(offer);
    var title = escapeHTML(offer.titulo);
    var store = escapeHTML(offer.loja);
    var search = escapeHTML(
      (offer.titulo + " " + offer.loja + " " + offer.categoria).toLowerCase()
    );

    return (
      '<article class="offer-card" data-store="' +
      store +
      '" data-search="' +
      search +
      '" style="--i:' +
      index +
      '">' +
      '<div class="offer-media">' +
      '<span class="discount-badge">' +
      d +
      "% off</span>" +
      imageMarkup(offer, false) +
      '<div class="offer-fallback" aria-hidden="true"><svg class="card-icon offer-fallback-icon"><use href="#i-general"></use></svg></div>' +
      "</div>" +
      '<div class="offer-meta"><span class="offer-store">' +
      store +
      '</span><span class="offer-time">' +
      escapeHTML(offer.horario || "agora") +
      "</span></div>" +
      '<h3 class="offer-title">' +
      title +
      "</h3>" +
      '<div class="offer-prices">' +
      '<strong class="offer-price">' +
      formatMoney(offer.precoPor) +
      "</strong>" +
      '<span class="offer-old">de ' +
      formatMoney(offer.precoDe) +
      "</span>" +
      (save > 0
        ? '<span class="offer-save">Economize ' + formatMoney(save) + "</span>"
        : "") +
      "</div>" +
      '<div class="offer-actions">' +
      '<a class="btn btn--buy" href="' +
      offerLink(offer) +
      '" target="_blank" rel="sponsored noopener" aria-label="Ver oferta de ' +
      title +
      " na " +
      store +
      '">Ver oferta</a>' +
      '<a class="btn btn--ghost" href="' +
      offerWhatsApp(offer) +
      '" target="_blank" rel="noopener" aria-label="Receber ' +
      title +
      ' no WhatsApp"><svg class="btn-icon icon-platform" aria-hidden="true"><use href="#i-whatsapp"></use></svg>No WhatsApp</a>' +
      "</div>" +
      "</article>"
    );
  };

  var featuredCard = function (offer) {
    var d = discountOf(offer);
    var save = savingsOf(offer);
    var title = escapeHTML(offer.titulo);
    var store = escapeHTML(offer.loja);

    return (
      '<article class="featured-card">' +
      '<div class="featured-media">' +
      '<span class="discount-badge">' +
      d +
      "% off</span>" +
      imageMarkup(offer, true) +
      '<div class="offer-fallback" aria-hidden="true"><svg class="card-icon offer-fallback-icon"><use href="#i-general"></use></svg></div>' +
      "</div>" +
      '<div class="featured-body">' +
      '<h2 class="featured-title">' +
      title +
      "</h2>" +
      '<p class="featured-price">' +
      formatMoney(offer.precoPor) +
      "</p>" +
      '<p class="offer-old">de ' +
      formatMoney(offer.precoDe) +
      "</p>" +
      (save > 0
        ? '<p class="offer-save">Economize ' + formatMoney(save) + "</p>"
        : "") +
      '<div class="offer-meta featured-meta"><span class="offer-store">' +
      store +
      '</span><span class="offer-time">' +
      escapeHTML(offer.horario || "agora") +
      "</span></div>" +
      '<div class="featured-actions">' +
      '<a class="btn btn--buy" href="' +
      offerLink(offer) +
      '" target="_blank" rel="sponsored noopener" aria-label="Ver oferta de ' +
      title +
      " na " +
      store +
      '">Ver oferta<svg class="icon-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>' +
      '<a class="btn btn--ghost" href="' +
      offerWhatsApp(offer) +
      '" target="_blank" rel="noopener" aria-label="Receber ' +
      title +
      ' no WhatsApp"><svg class="btn-icon icon-platform" aria-hidden="true"><use href="#i-whatsapp"></use></svg>No WhatsApp</a>' +
      "</div>" +
      "</div>" +
      "</article>"
    );
  };

  var offerGrid = document.querySelector("[data-offer-grid]");
  var featuredSlot = document.querySelector("[data-featured-offer]");
  var filterRow = document.querySelector("[data-store-filters]");
  var offerSearch = document.querySelector("[data-offer-search]");
  var offerEmpty = document.querySelector("[data-offer-empty]");
  var offerState = { store: "Todas", query: "" };

  var applyOfferFilters = function () {
    if (!offerGrid) {
      return;
    }

    var cards = offerGrid.querySelectorAll(".offer-card");
    var visible = 0;

    cards.forEach(function (card) {
      var storeMatch =
        offerState.store === "Todas" ||
        card.getAttribute("data-store") === offerState.store;
      var searchMatch =
        !offerState.query ||
        (card.getAttribute("data-search") || "").indexOf(offerState.query) !== -1;
      var show = storeMatch && searchMatch;

      card.hidden = !show;
      if (show) {
        visible += 1;
      }
    });

    if (offerEmpty) {
      offerEmpty.hidden = visible !== 0;
    }
  };

  var attachImageFallbacks = function (root) {
    root.querySelectorAll(".offer-image").forEach(function (image) {
      image.addEventListener("error", function () {
        image.hidden = true;
      });
    });
  };

  if (offerGrid && offers.length) {
    offerGrid.innerHTML = offers.map(offerCard).join("");
    attachImageFallbacks(offerGrid);

    document.querySelectorAll("[data-offer-count]").forEach(function (element) {
      element.textContent = String(offers.length);
    });

    if (featuredSlot) {
      var featured =
        offers.filter(function (offer) {
          return offer.destaque;
        })[0] || offers[0];

      if (featured) {
        featuredSlot.innerHTML = featuredCard(featured);
        attachImageFallbacks(featuredSlot);
      }
    }

    if (filterRow) {
      var stores = ["Todas"].concat(
        offers
          .map(function (offer) {
            return offer.loja;
          })
          .filter(function (store, index, list) {
            return store && list.indexOf(store) === index;
          })
      );

      filterRow.innerHTML = stores
        .map(function (store, index) {
          return (
            '<button class="filter-chip' +
            (index === 0 ? " is-active" : "") +
            '" type="button" data-store="' +
            escapeHTML(store) +
            '">' +
            escapeHTML(store) +
            "</button>"
          );
        })
        .join("");

      filterRow.addEventListener("click", function (event) {
        var button = event.target.closest("[data-store]");
        if (!button) {
          return;
        }

        filterRow.querySelectorAll(".filter-chip").forEach(function (chip) {
          chip.classList.toggle("is-active", chip === button);
        });

        offerState.store = button.getAttribute("data-store");
        applyOfferFilters();
      });
    }

    if (offerSearch) {
      offerSearch.addEventListener("input", function () {
        offerState.query = offerSearch.value.trim().toLowerCase();
        applyOfferFilters();
      });
    }
  }

  /* ---------------------------------------------------------
     Busca nos grupos
     --------------------------------------------------------- */

  var groupSearch = document.querySelector("[data-group-search]");
  var groupCards = Array.prototype.slice.call(
    document.querySelectorAll("[data-group-card]")
  );
  var groupEmpty = document.querySelector("[data-group-empty]");

  if (groupSearch && groupCards.length) {
    groupSearch.addEventListener("input", function () {
      var query = groupSearch.value.trim().toLowerCase();
      var visible = 0;

      groupCards.forEach(function (card) {
        var show =
          !query || card.textContent.toLowerCase().indexOf(query) !== -1;
        card.hidden = !show;
        if (show) {
          visible += 1;
        }
      });

      if (groupEmpty) {
        groupEmpty.hidden = visible !== 0;
      }
    });
  }

  /* ---------------------------------------------------------
     Entrada dos blocos
     --------------------------------------------------------- */

  var revealItems = Array.prototype.slice.call(
    document.querySelectorAll("[data-reveal]")
  );

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-in");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }

          var item = entry.target;
          var delay = item.getAttribute("data-delay");

          if (delay) {
            item.style.setProperty("--reveal-delay", delay + "ms");
          }

          item.classList.add("is-in");
          observer.unobserve(item);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }
})();
