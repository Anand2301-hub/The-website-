// ===== Hero Slideshow =====
(function () {
    const slides = document.querySelectorAll('#heroSlides .hero-slide');
    const dots = document.querySelectorAll('#heroDots .hero-dot');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    const heroSlides = document.getElementById('heroSlides');
    let current = 0;
    let autoTimer;

    function goTo(index) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    function nextSlide() { goTo(current + 1); }
    function prevSlide() { goTo(current - 1); }

    function startAuto() {
        clearInterval(autoTimer);
        autoTimer = setInterval(nextSlide, 4000);
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', function () { nextSlide(); startAuto(); });
        prevBtn.addEventListener('click', function () { prevSlide(); startAuto(); });
    }

    dots.forEach(function (dot, i) {
        dot.addEventListener('click', function () { goTo(i); startAuto(); });
    });

    // Mobile swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    if (heroSlides) {
        heroSlides.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        heroSlides.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchEndX - touchStartX;
            if (Math.abs(diff) > 40) {
                if (diff < 0) { nextSlide(); } else { prevSlide(); }
                startAuto();
            }
        }, { passive: true });
    }

    startAuto();
})();

// ===== Gallery Modal =====
(function () {
    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('galleryModalImg');
    const modalTitle = document.getElementById('galleryModalTitle');
    const modalDesc = document.getElementById('galleryModalDesc');
    const closeBtn = document.getElementById('galleryModalClose');
    const figures = document.querySelectorAll('.gallery figure');

    if (!modal) return;

    figures.forEach(function (figure) {
        figure.addEventListener('click', function () {
            const img = figure.querySelector('img');
            const name = figure.getAttribute('data-name') || figure.querySelector('figcaption').textContent;
            const desc = figure.getAttribute('data-desc') || '';

            modalImg.src = img.src;
            modalImg.alt = name;
            modalTitle.textContent = name;
            modalDesc.textContent = desc;
            modal.classList.add('open');
        });
    });

    function closeModal() {
        modal.classList.remove('open');
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeModal();
    });
})();
