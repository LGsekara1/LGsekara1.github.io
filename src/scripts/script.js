/* ==============================
   Element references
================================ */

const navToggle    = document.getElementById('navToggle');
const siteNav       = document.getElementById('siteNav');
const navLinks      = document.querySelectorAll('nav a');
const topButton      = document.getElementById('topButton');

/* ==============================
   Mobile nav toggle
================================ */

function setNavOpen(isOpen) {
    siteNav.classList.toggle('open', isOpen);
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
}

navToggle.addEventListener('click', () => {
    setNavOpen(!siteNav.classList.contains('open'));
});

navLinks.forEach(link => {
    link.addEventListener('click', () => setNavOpen(false));
});

document.querySelector('.home-header .logo')?.addEventListener('click', () => setNavOpen(false));

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && siteNav.classList.contains('open')) {
        setNavOpen(false);
        navToggle.focus();
    }
});

/* Highlight the homepage section at its anchor offset. */
function initScrollSpy() {
    const sectionLinks = [...navLinks].filter(link => link.getAttribute('href').startsWith('#'));
    const sections = sectionLinks.map(link => document.getElementById(link.hash.slice(1)));
    if (!sections.length) return;

    let activeIndex = -1;
    let anchorOffset;

    function updateActiveLink() {
        let nextIndex = -1;
        sections.forEach((section, index) => {
            if (section.getBoundingClientRect().top <= anchorOffset) nextIndex = index;
        });

        const scrolledToBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (scrolledToBottom) nextIndex = sections.length - 1;
        if (nextIndex === activeIndex) return;

        activeIndex = nextIndex;
        sectionLinks.forEach((link, index) => {
            const isActive = index === activeIndex;
            link.classList.toggle('active', isActive);
            if (isActive) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }

    function updateAnchorOffset() {
        anchorOffset = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 2;
        updateActiveLink();
    }

    updateAnchorOffset();
    window.addEventListener('resize', updateAnchorOffset);
    window.addEventListener('scroll', updateActiveLink, { passive: true });
}

initScrollSpy();

/* ==============================
   Reveal-on-scroll animations
================================ */

const revealTargets = document.querySelectorAll(
    '.card, .project, .skill-card, .timeline-item, .about-content, .contact'
);

revealTargets.forEach(el => el.classList.add('hidden'));

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            entry.target.classList.remove('hidden');
            revealObserver.unobserve(entry.target);
        }

    });

}, { threshold: 0.15 });

revealTargets.forEach(el => revealObserver.observe(el));

/* ==============================
   Back-to-top button
================================ */

window.addEventListener('scroll', () => {

    if (window.scrollY > 500) {
        topButton.style.opacity = '1';
        topButton.style.pointerEvents = 'auto';
    } else {
        topButton.style.opacity = '0';
        topButton.style.pointerEvents = 'none';
    }

});

topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Project-page 

/* ==============================
   Image Carousel Functionality
================================ */

function initCarousel() {
    const slide = document.getElementById('carouselSlide');
    const dotsContainer = document.getElementById('carouselDots');

    // Exit early if carousel isn't present on the current page
    if (!slide || !dotsContainer) return;

    const images = slide.querySelectorAll('img');
    let currentIndex = 0;

    // Build dynamic navigation dots
    images.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.dot');

    function updateCarouselHeight() {
        const activeImage = images[currentIndex];
        if (activeImage && activeImage.complete && activeImage.naturalWidth) {
            slide.parentElement.style.height = `${Math.min(
                activeImage.offsetHeight,
                400
            )}px`;
        }
    }

    function goToSlide(index) {
        currentIndex = index;
        slide.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateCarouselHeight();
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    images.forEach(image => image.addEventListener('load', updateCarouselHeight));
    window.addEventListener('resize', updateCarouselHeight);
    updateCarouselHeight();

    // Auto rotate every 1 second
    setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        goToSlide(currentIndex);
    }, 1500);
}

initCarousel();
