// =============================================
// INDUSTRIES CAROUSEL
// =============================================
(function () {
  var outer = document.getElementById('carouselOuter');
  var track = document.getElementById('carouselTrack');
  var dotsContainer = document.getElementById('carouselDots');
  var cards = Array.from(track.querySelectorAll('.scaf-card'));
  var total = cards.length;
  var current = 0;
  var autoTimer;

  function getVisible() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 992) return 2;
    return 3;
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    var vis = getVisible();
    var dotCount = Math.ceil(total / vis);
    for (var i = 0; i < dotCount; i++) {
      var dot = document.createElement('div');
      dot.className = 'dot';
      if (i === 0) dot.classList.add('active');
      (function (idx) {
        dot.addEventListener('click', function () { goTo(idx * vis); resetAuto(); });
      })(i);
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    var vis = getVisible();
    var dotIndex = Math.floor(current / vis);
    document.querySelectorAll('#carouselDots .dot').forEach(function (dot, i) {
      dot.classList.toggle('active', i === dotIndex);
    });
  }

  function setWidths() {
    var vis = getVisible();
    var gap = 20;
    var outerW = outer.offsetWidth;
    var w = (outerW - gap * (vis - 1)) / vis;
    cards.forEach(function (c) { c.style.flexBasis = w + 'px'; c.style.minWidth = w + 'px'; });
  }

  function goTo(i, instant) {
    var vis = getVisible();
    var max = total - vis;
    if (i < 0) i = max;
    if (i > max) i = 0;
    current = i;
    var gap = 20;
    var w = cards[0].offsetWidth + gap;
    track.style.transition = instant ? 'none' : 'transform .45s cubic-bezier(.4,0,.2,1)';
    track.style.transform = 'translateX(-' + (current * w) + 'px)';
    updateDots();
  }

  function startAuto() { clearInterval(autoTimer); autoTimer = setInterval(function () { goTo(current + getVisible()); }, 3500); }
  function resetAuto() { clearInterval(autoTimer); startAuto(); }

  outer.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
  outer.addEventListener('mouseleave', startAuto);

  var touchX2 = 0;
  outer.addEventListener('touchstart', function (e) { touchX2 = e.touches[0].clientX; }, { passive: true });
  outer.addEventListener('touchend', function (e) {
    var diff = touchX2 - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { goTo(diff > 0 ? current + getVisible() : current - getVisible()); resetAuto(); }
  });

  var resT;
  window.addEventListener('resize', function () {
    clearTimeout(resT);
    resT = setTimeout(function () { setWidths(); buildDots(); goTo(current, true); }, 100);
  });

  setWidths();
  buildDots();
  goTo(0, true);
  startAuto();
})();

// =============================================
// NEWS CAROUSEL
// =============================================
(function () {
  var track = document.getElementById('cardsTrack');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var dotsContainer = document.getElementById('carouselDots');

  var originalCards = Array.from(track.querySelectorAll('.card-slide'));
  var totalOriginal = originalCards.length;
  var currentIndex = 0;
  var isTransitioning = false;

  function getVisibleCount() {
    if (window.innerWidth < 576) return 1;
    if (window.innerWidth < 992) return 2;
    return 3;
  }

  function setupClones() {
    track.querySelectorAll('.clone').forEach(function (c) { c.remove(); });
    var vis = getVisibleCount();
    for (var i = 0; i < vis; i++) {
      var clone = originalCards[i % totalOriginal].cloneNode(true);
      clone.classList.add('clone');
      track.appendChild(clone);
    }
    for (var i = vis - 1; i >= 0; i--) {
      var clone = originalCards[(totalOriginal - vis + i) % totalOriginal].cloneNode(true);
      clone.classList.add('clone');
      track.insertBefore(clone, track.firstChild);
    }
  }

  function getCardWidth() {
    var card = track.querySelector('.card-slide');
    return card.getBoundingClientRect().width + 16;
  }

  function jumpToIndex(index, animate) {
    var vis = getVisibleCount();
    var realPos = vis + index;
    var cw = getCardWidth();
    track.style.transition = animate ? 'transform 0.4s ease' : 'none';
    track.style.transform = 'translateX(-' + (realPos * cw) + 'px)';
  }

  function goTo(index) {
    if (isTransitioning) return;
    isTransitioning = true;
    if (index >= totalOriginal) index = 0;
    if (index < 0) index = totalOriginal - 1;
    currentIndex = index;
    jumpToIndex(currentIndex, true);
    updateDots();
    setTimeout(function () { isTransitioning = false; }, 420);
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    for (var i = 0; i < totalOriginal; i++) {
      var dot = document.createElement('div');
      dot.className = 'dot';
      if (i === currentIndex) dot.classList.add('active');
      (function (idx) { dot.addEventListener('click', function () { goTo(idx); }); })(i);
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    document.querySelectorAll('#carouselDots .dot').forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  prevBtn.addEventListener('click', function () { goTo(currentIndex - 1); });
  nextBtn.addEventListener('click', function () { goTo(currentIndex + 1); });

  var autoPlay = setInterval(function () { goTo(currentIndex + 1); }, 3500);
  document.querySelector('.cards-viewport').addEventListener('mouseenter', function () { clearInterval(autoPlay); });
  document.querySelector('.cards-viewport').addEventListener('mouseleave', function () {
    autoPlay = setInterval(function () { goTo(currentIndex + 1); }, 3500);
  });

  function init() { setupClones(); buildDots(); jumpToIndex(currentIndex, false); }
  window.addEventListener('resize', function () { currentIndex = 0; init(); updateDots(); });
  init();

  function attachArticleToggles() {
    var viewport = document.querySelector('.cards-viewport');
    if (!viewport) return;
    viewport.addEventListener('click', function (event) {
      var button = event.target.closest('.read-more');
      if (!button) return;
      event.preventDefault();
      var card = button.closest('.blog-card');
      if (!card) return;
      var fullText = card.querySelector('.article-full');
      if (!fullText) return;
      var expanded = card.classList.toggle('expanded');
      button.textContent = expanded ? 'Show Less' : 'Read More';
    });
  }

  attachArticleToggles();
})();

// =============================================
// FLAG CAROUSEL
// =============================================
(function () {
  var track = document.getElementById('servingFlagTrack');
  var prevBtn = document.getElementById('servingPrevBtn');
  var nextBtn = document.getElementById('servingNextBtn');
  var items = track.querySelectorAll('.flag-item');
  var totalItems = items.length;
  var currentSlide = 0;

  function getVisible() { return window.innerWidth <= 600 ? 1 : 4; }
  function getTotalSlides() { return Math.ceil(totalItems / getVisible()); }

  function goToSlide(index) {
    currentSlide = index;
    var vis = getVisible();
    var itemWidth = items[0].offsetWidth + 18;
    var slideWidth = vis * itemWidth;
    track.style.transform = 'translateX(-' + (currentSlide * slideWidth) + 'px)';
  }

  prevBtn.addEventListener('click', function () {
    currentSlide = (currentSlide - 1 + getTotalSlides()) % getTotalSlides();
    goToSlide(currentSlide);
  });
  nextBtn.addEventListener('click', function () {
    currentSlide = (currentSlide + 1) % getTotalSlides();
    goToSlide(currentSlide);
  });

  window.addEventListener('resize', function () {
    currentSlide = 0;
    goToSlide(0);
  });
})();