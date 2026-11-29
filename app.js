(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------
     Relógio de Brasília + contagem para a próxima janela
     --------------------------------------------------------- */

  var countdownEl = document.getElementById("countdown");
  var agoraEl = document.getElementById("agora");

  if (countdownEl && agoraEl && window.Intl) {
    var WINDOWS = [8, 12, 18, 21];
    var formatter;

    try {
      formatter = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
      });
    } catch (error) {
      formatter = null;
    }

    if (formatter) {
      var pad = function (value) {
        return String(value).padStart(2, "0");
      };

      var readClock = function () {
        var parts = formatter.formatToParts(new Date());
        var values = {};

        parts.forEach(function (part) {
          values[part.type] = part.value;
        });

        return {
          h: Number(values.hour),
          m: Number(values.minute),
          s: Number(values.second)
        };
      };

      var tick = function () {
        var time = readClock();
        var now = time.h * 3600 + time.m * 60 + time.s;
        var next = null;

        for (var i = 0; i < WINDOWS.length; i += 1) {
          var candidate = WINDOWS[i] * 3600;
          if (candidate > now) {
            next = candidate;
            break;
          }
        }

        if (next === null) {
          next = WINDOWS[0] * 3600 + 86400;
        }

        var remaining = next - now;
        var hours = Math.floor(remaining / 3600);
        var minutes = Math.floor((remaining % 3600) / 60);
        var seconds = remaining % 60;

        countdownEl.textContent =
          pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
        agoraEl.textContent =
          "Agora são " + pad(time.h) + "h" + pad(time.m) + ", horário de Brasília";
      };

      tick();
      window.setInterval(tick, 1000);
    }
  }

  /* ---------------------------------------------------------
     Foto do painel acompanha a seção que está sendo lida
     --------------------------------------------------------- */

  var photoSections = Array.prototype.slice.call(
    document.querySelectorAll("[data-photo]")
  );
  var panelPhotos = Array.prototype.slice.call(
    document.querySelectorAll("[data-photo-img]")
  );
  var photoCaption = document.querySelector("[data-photo-caption]");
  var captions = [
    "Famílias na feira livre, São Paulo",
    "Barracas da feira, São Paulo",
    "Frutas da estação, São Paulo",
    "Compradores na feira, São Paulo"
  ];
  var currentPhoto = -1;
  var photoFrame = 0;

  var showPhoto = function (index) {
    if (index === currentPhoto) {
      return;
    }

    currentPhoto = index;

    panelPhotos.forEach(function (img) {
      img.classList.toggle(
        "is-active",
        Number(img.getAttribute("data-photo-img")) === index
      );
    });

    if (photoCaption) {
      photoCaption.textContent = captions[index] || "";
    }
  };

  var updatePhoto = function () {
    photoFrame = 0;

    var marker = window.innerHeight * 0.42;
    var active = 0;

    photoSections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= marker) {
        active = Number(section.getAttribute("data-photo"));
      }
    });

    showPhoto(active);
  };

  if (photoSections.length && panelPhotos.length) {
    updatePhoto();

    window.addEventListener(
      "scroll",
      function () {
        if (!photoFrame) {
          photoFrame = window.requestAnimationFrame(updatePhoto);
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", updatePhoto);
  }

  /* ---------------------------------------------------------
     Entrada dos blocos quando aparecem na tela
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
