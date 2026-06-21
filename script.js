/*
  ============================================================
  META PIXEL — Eventos personalizados opcionales
  ============================================================
  fbq('track', 'Contact', { content_name: 'Spirit Landing' });
  */

/*
  ============================================================
  GOOGLE ANALYTICS 4 — Eventos personalizados opcionales
  ============================================================
  gtag('event', 'whatsapp_click', { course: 'verano' });
  */

/*
  ============================================================
  GOOGLE TAG MANAGER — dataLayer push opcional
  ============================================================
  dataLayer.push({ event: 'whatsapp_click', course: 'verano' });
  */

(function () {
  'use strict';

  var SPIRIT_WHATSAPP = {
    phone: '5215534147486',
    messages: {
      general: 'Hola, quiero informes de los cursos activos de Spirit Academia.',
      verano: 'Hola, quiero informes del Curso de Verano Creativo para niños.',
      dibujo: 'Hola, quiero informes del Curso de Iniciación en el Dibujo de 3 meses.',
      color: 'Hola, quiero informes del Curso de Teoría del Color para Artistas.'
    }
  };

  function buildWhatsAppUrl(key) {
    var message = SPIRIT_WHATSAPP.messages[key] || SPIRIT_WHATSAPP.messages.general;
    return 'https://wa.me/' + SPIRIT_WHATSAPP.phone + '?text=' + encodeURIComponent(message);
  }

  function initWhatsAppLinks() {
    var buttons = document.querySelectorAll('.spirit-landing [data-spirit-wa]');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var key = btn.getAttribute('data-spirit-wa');
      btn.setAttribute('href', buildWhatsAppUrl(key));
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    }
  }

  function initSmoothScroll() {
    var links = document.querySelectorAll('.spirit-landing a[href^="#"]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (!href || href === '#') return;

        var target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  function initImageFallbacks() {
    var images = document.querySelectorAll('.spirit-landing img');
    for (var i = 0; i < images.length; i++) {
      (function (img) {
        var frame = img.closest('.spirit-media-frame');

        function markLoaded() {
          if (frame) {
            frame.classList.add('spirit-media-frame--loaded');
            frame.classList.add('spirit-media-frame--framed');
            frame.classList.remove('spirit-media-frame--empty');
          }
        }

        function markFallback() {
          img.classList.add('spirit-img--fallback');
          if (frame) {
            frame.classList.add('spirit-media-frame--empty');
            frame.classList.remove('spirit-media-frame--loaded');
          }
        }

        img.addEventListener('load', markLoaded);
        img.addEventListener('error', markFallback);

        if (img.complete) {
          if (img.naturalWidth > 0) {
            markLoaded();
          } else {
            markFallback();
          }
        }
      })(images[i]);
    }
  }

  function initFaqAccordion() {
    var items = document.querySelectorAll('.spirit-landing .spirit-faq__item');
    if (!items.length) return;

    for (var i = 0; i < items.length; i++) {
      items[i].addEventListener('toggle', function () {
        if (!this.open) return;

        for (var j = 0; j < items.length; j++) {
          if (items[j] !== this && items[j].open) {
            items[j].open = false;
          }
        }
      });
    }
  }

  function initCarousels() {
    var carousels = document.querySelectorAll('.spirit-landing [data-spirit-carousel]');

    for (var c = 0; c < carousels.length; c++) {
      (function (carousel) {
        var track = carousel.querySelector('.spirit-carousel__track');
        var allSlides = carousel.querySelectorAll('.spirit-carousel__slide');
        var prevBtn = carousel.querySelector('.spirit-carousel__btn--prev');
        var nextBtn = carousel.querySelector('.spirit-carousel__btn--next');
        var counter = carousel.querySelector('.spirit-carousel__counter');
        var dotsWrap = carousel.querySelector('.spirit-carousel__dots');
        var index = 0;
        var touchStartX = 0;
        var touchDeltaX = 0;
        var filter = 'all';

        if (!track || !allSlides.length) return;

        function getVisibleSlides() {
          var visible = [];
          for (var i = 0; i < allSlides.length; i++) {
            if (!allSlides[i].classList.contains('spirit-carousel__slide--hidden')) {
              visible.push(allSlides[i]);
            }
          }
          return visible;
        }

        function applyFilter(course) {
          filter = course || 'all';
          for (var i = 0; i < allSlides.length; i++) {
            var slideCourse = allSlides[i].getAttribute('data-spirit-course');
            var show = filter === 'all' || slideCourse === filter;
            allSlides[i].classList.toggle('spirit-carousel__slide--hidden', !show);
          }
          index = 0;
          goTo(0);
        }

        function goTo(i) {
          var slides = getVisibleSlides();
          var total = slides.length;

          if (!total) {
            track.style.transform = 'translateX(0)';
            if (counter) counter.textContent = '0 / 0';
            if (prevBtn) prevBtn.disabled = true;
            if (nextBtn) nextBtn.disabled = true;
            if (dotsWrap) dotsWrap.innerHTML = '';
            return;
          }

          index = (i + total) % total;
          track.style.transform = 'translateX(-' + (index * 100) + '%)';

          if (counter) {
            counter.textContent = (index + 1) + ' / ' + total;
          }

          if (dotsWrap) {
            var dots = dotsWrap.querySelectorAll('.spirit-carousel__dot');
            for (var d = 0; d < dots.length; d++) {
              var isActive = d === index;
              dots[d].classList.toggle('spirit-carousel__dot--active', isActive);
              dots[d].setAttribute('aria-selected', isActive ? 'true' : 'false');
            }
          }

          if (prevBtn) prevBtn.disabled = total <= 1;
          if (nextBtn) nextBtn.disabled = total <= 1;
        }

        function rebuildDots() {
          if (!dotsWrap) return;
          var slides = getVisibleSlides();
          dotsWrap.innerHTML = '';

          for (var s = 0; s < slides.length; s++) {
            var dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'spirit-carousel__dot' + (s === 0 ? ' spirit-carousel__dot--active' : '');
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', 'Evidencia ' + (s + 1));
            dot.setAttribute('aria-selected', s === 0 ? 'true' : 'false');
            (function (slideIndex) {
              dot.addEventListener('click', function () {
                goTo(slideIndex);
              });
            })(s);
            dotsWrap.appendChild(dot);
          }
        }

        function refreshCarousel() {
          rebuildDots();
          goTo(0);
        }

        carousel._spiritApplyGalleryFilter = applyFilter;
        carousel._spiritRefreshCarousel = refreshCarousel;

        if (prevBtn) {
          prevBtn.addEventListener('click', function () {
            goTo(index - 1);
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            goTo(index + 1);
          });
        }

        var viewport = carousel.querySelector('.spirit-carousel__viewport');
        if (viewport) {
          viewport.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
            touchDeltaX = 0;
          }, { passive: true });

          viewport.addEventListener('touchmove', function (e) {
            touchDeltaX = e.changedTouches[0].screenX - touchStartX;
          }, { passive: true });

          viewport.addEventListener('touchend', function () {
            if (Math.abs(touchDeltaX) < 40) return;
            if (touchDeltaX < 0) {
              goTo(index + 1);
            } else {
              goTo(index - 1);
            }
          }, { passive: true });
        }

        refreshCarousel();
      })(carousels[c]);
    }
  }

  function initGalleryFilters() {
    var filters = document.querySelectorAll('.spirit-landing [data-spirit-gallery-filter]');
    if (!filters.length) return;

    for (var i = 0; i < filters.length; i++) {
      filters[i].addEventListener('click', function () {
        var course = this.getAttribute('data-spirit-gallery-filter');

        for (var f = 0; f < filters.length; f++) {
          var isActive = filters[f] === this;
          filters[f].classList.toggle('spirit-gallery__filter--active', isActive);
          filters[f].setAttribute('aria-pressed', isActive ? 'true' : 'false');
        }

        var carousel = document.querySelector('.spirit-landing .spirit-carousel--gallery');
        if (carousel && typeof carousel._spiritApplyGalleryFilter === 'function') {
          carousel._spiritApplyGalleryFilter(course);
          carousel._spiritRefreshCarousel();
        }
      });
    }
  }

  function init() {
    initWhatsAppLinks();
    initSmoothScroll();
    initImageFallbacks();
    initFaqAccordion();
    initCarousels();
    initGalleryFilters();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
