/**
 * Animated Counter
 * Counts up when element scrolls into view
 */
document.addEventListener('DOMContentLoaded', function() {
  /* =============================================
     ANIMATED COUNTER
  ============================================= */
  const counters = document.querySelectorAll('.num[data-target]');
  const duration = 2000; // Animation duration in ms
  let hasAnimated = false;

  const animateCounter = (counter) => {
    const target = parseInt(counter.getAttribute('data-target'));
    const start = 0;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeOutQuart * target);

      counter.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };

    requestAnimationFrame(updateCounter);
  };

  // Intersection Observer to trigger animation when visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        counters.forEach(counter => animateCounter(counter));
        hasAnimated = true;
      }
    });
  }, {
    threshold: 0.3 // Trigger when 30% of element is visible
  });

  // Observe the stat cards container
  const statsContainer = document.querySelector('.about-stats-float');
  if (statsContainer) {
    observer.observe(statsContainer);
  }

  /* =============================================
     SMOOTH SCROLL FOR ANCHOR LINKS
  ============================================= */
  const smoothScrollLinks = document.querySelectorAll('.smooth-scroll[href^="#"]');
  smoothScrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  /* =============================================
     INDUSTRIES CAROUSEL (Home Page)
  ============================================= */
  const carouselTrack = document.getElementById('carouselTrack');
  const carouselDots = document.getElementById('carouselDots');
  
  if (carouselTrack && carouselDots) {
    const cards = carouselTrack.querySelectorAll('.scaf-card');
    const cardCount = cards.length;
    let currentIndex = 0;
    let cardsToShow = 3;

    function updateCardsToShow() {
      if (window.innerWidth < 992) cardsToShow = 2;
      if (window.innerWidth < 768) cardsToShow = 1;
    }

    function createDots() {
      carouselDots.innerHTML = '';
      const totalDots = Math.ceil(cardCount / cardsToShow);
      for (let i = 0; i < totalDots; i++) {
        const dot = document.createElement('button');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        carouselDots.appendChild(dot);
      }
    }

    function updateDots() {
      const dots = carouselDots.querySelectorAll('.dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }

    function goToSlide(index) {
      currentIndex = index;
      const cardWidth = cards[0].offsetWidth;
      const gap = 20; // matches CSS gap
      const offset = -(currentIndex * (cardWidth + gap) * cardsToShow);
      carouselTrack.style.transform = `translateX(${offset}px)`;
      updateDots();
    }

    function nextSlide() {
      const totalDots = Math.ceil(cardCount / cardsToShow);
      currentIndex = (currentIndex + 1) % totalDots;
      goToSlide(currentIndex);
    }

    function prevSlide() {
      const totalDots = Math.ceil(cardCount / cardsToShow);
      currentIndex = (currentIndex - 1 + totalDots) % totalDots;
      goToSlide(currentIndex);
    }

    // Initialize
    updateCardsToShow();
    createDots();

    // Auto-play carousel
    let autoPlay = setInterval(nextSlide, 5000);
    carouselTrack.addEventListener('mouseenter', () => clearInterval(autoPlay));
    carouselTrack.addEventListener('mouseleave', () => autoPlay = setInterval(nextSlide, 5000));

    // Navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    // Handle resize
    window.addEventListener('resize', () => {
      updateCardsToShow();
      createDots();
      goToSlide(0);
    });
  }

  /* =============================================
     SERVING (FLAG) CAROUSEL
  ============================================= */
  const servingTrack = document.getElementById('servingFlagTrack');
  const servingPrevBtn = document.getElementById('servingPrevBtn');
  const servingNextBtn = document.getElementById('servingNextBtn');

  if (servingTrack && servingPrevBtn && servingNextBtn) {
    const flags = servingTrack.querySelectorAll('.flag-item');
    let currentFlagIndex = 0;
    const flagWidth = flags[0]?.offsetWidth || 0;
    const flagGap = 18;

    function updateServingCarousel() {
      const offset = -(currentFlagIndex * (flagWidth + flagGap));
      servingTrack.style.transform = `translateX(${offset}px)`;
    }

    servingPrevBtn.addEventListener('click', () => {
      currentFlagIndex = Math.max(currentFlagIndex - 1, 0);
      updateServingCarousel();
    });

    servingNextBtn.addEventListener('click', () => {
      const maxIndex = flags.length - Math.floor(servingTrack.parentElement.offsetWidth / (flagWidth + flagGap));
      currentFlagIndex = Math.min(currentFlagIndex + 1, maxIndex);
      updateServingCarousel();
    });
  }

  /* =============================================
     NEWS/BLOG CAROUSEL
  ============================================= */
  const cardsTrack = document.getElementById('cardsTrack');
  if (cardsTrack) {
    const slides = cardsTrack.querySelectorAll('.card-slide');
    let currentSlideIndex = 0;

    function updateCardsCarousel() {
      const slideWidth = slides[0].offsetWidth;
      const gap = 16;
      const offset = -(currentSlideIndex * (slideWidth + gap));
      cardsTrack.style.transform = `translateX(${offset}px)`;
    }

    const blogPrevBtn = document.getElementById('prevBtn');
    const blogNextBtn = document.getElementById('nextBtn');

    if (blogPrevBtn) {
      blogPrevBtn.addEventListener('click', () => {
        currentSlideIndex = Math.max(currentSlideIndex - 1, 0);
        updateCardsCarousel();
      });
    }

    if (blogNextBtn) {
      blogNextBtn.addEventListener('click', () => {
        const visibleSlides = Math.floor(cardsTrack.parentElement.offsetWidth / (slides[0]?.offsetWidth + 16));
        const maxIndex = slides.length - visibleSlides;
        currentSlideIndex = Math.min(currentSlideIndex + 1, maxIndex);
        updateCardsCarousel();
      });
    }

    // Auto-play
    let blogAutoPlay = setInterval(() => {
      const visibleSlides = Math.floor(cardsTrack.parentElement.offsetWidth / (slides[0]?.offsetWidth + 16));
      const maxIndex = slides.length - visibleSlides;
      currentSlideIndex = (currentSlideIndex + 1) > maxIndex ? 0 : currentSlideIndex + 1;
      updateCardsCarousel();
    }, 5000);

    cardsTrack.addEventListener('mouseenter', () => clearInterval(blogAutoPlay));
    cardsTrack.addEventListener('mouseleave', () => blogAutoPlay = setInterval(() => {
      const visibleSlides = Math.floor(cardsTrack.parentElement.offsetWidth / (slides[0]?.offsetWidth + 16));
      const maxIndex = slides.length - visibleSlides;
      currentSlideIndex = (currentSlideIndex + 1) > maxIndex ? 0 : currentSlideIndex + 1;
      updateCardsCarousel();
    }, 5000));
  }

  /* =============================================
     HERO CAROUSEL
  ============================================= */
  const heroCarousel = document.querySelector('.hero-carousel');
  if (heroCarousel) {
    const slides = heroCarousel.querySelectorAll('.hero-slide');
    const indicators = heroCarousel.querySelectorAll('.indicator');
    let currentSlide = 0;
    let autoPlayInterval;
    const autoPlayDelay = 6000; // 6 seconds

    function showSlide(index, direction = 'next') {
      const currentSlideEl = slides[currentSlide];
      const nextSlideEl = slides[index];

      // Remove active class from current
      currentSlideEl.classList.remove('active');
      indicators[currentSlide].classList.remove('active');

      // Set direction class for animation
      if (direction === 'next') {
        nextSlideEl.classList.add('active');
      } else {
        // For previous, we need to position the slide first
        nextSlideEl.style.transition = 'none';
        nextSlideEl.classList.add('active');
        nextSlideEl.classList.add('prev-slide');
        
        // Force reflow
        void nextSlideEl.offsetWidth;
        
        nextSlideEl.style.transition = '';
        nextSlideEl.classList.remove('prev-slide');
      }

      // Update current index
      currentSlide = index;

      // Update indicators
      indicators[currentSlide].classList.add('active');
    }

    function nextSlide() {
      const nextIndex = (currentSlide + 1) % slides.length;
      showSlide(nextIndex, 'next');
    }

    function goToSlide(index) {
      if (index === currentSlide) return;
      const direction = index > currentSlide ? 'next' : 'prev';
      showSlide(index, direction);
    }

    function startAutoPlay() {
      autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }

    function stopAutoPlay() {
      clearInterval(autoPlayInterval);
    }

    // Event listeners for indicators
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => {
        goToSlide(index);
        stopAutoPlay();
        startAutoPlay();
      });
    });

    // Pause autoplay on hover
    heroCarousel.addEventListener('mouseenter', stopAutoPlay);
    heroCarousel.addEventListener('mouseleave', startAutoPlay);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        const prevIndex = currentSlide > 0 ? currentSlide - 1 : slides.length - 1;
        goToSlide(prevIndex);
        stopAutoPlay();
        startAutoPlay();
      } else if (e.key === 'ArrowRight') {
        const nextIndex = (currentSlide + 1) % slides.length;
        goToSlide(nextIndex);
        stopAutoPlay();
        startAutoPlay();
      }
    });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    heroCarousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroCarousel.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    function handleSwipe() {
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          // Swipe left - next slide
          const nextIndex = (currentSlide + 1) % slides.length;
          goToSlide(nextIndex);
        } else {
          // Swipe right - previous slide
          const prevIndex = currentSlide > 0 ? currentSlide - 1 : slides.length - 1;
          goToSlide(prevIndex);
        }
        stopAutoPlay();
        startAutoPlay();
      }
    }

    // Start autoplay on page load
    startAutoPlay();
  }

  /* =============================================
     NAVBAR DROPDOWN ON HOVER
  ============================================= */
  document.addEventListener('DOMContentLoaded', function() {
    const dropdowns = document.querySelectorAll('.gh-nav .dropdown');

    dropdowns.forEach(dropdown => {
      const dropdownToggle = dropdown.querySelector('.dropdown-toggle');
      const dropdownMenu = dropdown.querySelector('.dropdown-menu');

      if (dropdownToggle && dropdownMenu) {
        // Show dropdown on hover
        dropdown.addEventListener('mouseenter', () => {
          dropdownMenu.classList.add('show');
          dropdownToggle.setAttribute('aria-expanded', 'true');
        });

        dropdown.addEventListener('mouseleave', () => {
          dropdownMenu.classList.remove('show');
          dropdownToggle.setAttribute('aria-expanded', 'false');
        });

        // Prevent dropdown from closing when hovering over menu
        dropdownMenu.addEventListener('mouseenter', () => {
          dropdownMenu.classList.add('show');
        });

        dropdownMenu.addEventListener('mouseleave', () => {
          dropdownMenu.classList.remove('show');
        });
      }
    });
  });
});
