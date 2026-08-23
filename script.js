/* ==============================
   Element references
================================ */

const header      = document.querySelector('header');
const navToggle    = document.getElementById('navToggle');
const siteNav       = document.getElementById('siteNav');
const navLinks      = document.querySelectorAll('nav a');
const sections       = document.querySelectorAll('section[id]');
const topButton      = document.getElementById('topButton');

/* ==============================
   Mobile nav toggle
================================ */

navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Close the mobile menu after a link is tapped
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

/* ==============================
   Scrollspy — highlight the nav
   link for the section in view

   Uses IntersectionObserver instead of manual
   scroll-position math: we watch a thin horizontal
   "trigger line" just below the fixed header, and
   whichever section is crossing that line is marked
   active. This is what the browser itself uses to
   track layout, so it can't drift out of sync the
   way hand-rolled offset math can.
================================ */

function setActiveLink(sectionId) {

    navLinks.forEach(link => {
        const linkTarget = link.getAttribute('href').replace('#', '');
        link.classList.toggle('active', linkTarget === sectionId);
    });

}

function initScrollSpy() {

    const headerHeight = header.offsetHeight;

    // Trigger line sits just under the header. The bottom margin is
    // pulled up a lot so the "active zone" stays a thin strip near
    // the top of the viewport rather than the whole screen — that's
    // what lets short sections (like Education) get their turn
    // instead of being swallowed by a taller neighbour.
    const spyObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActiveLink(entry.target.id);
            }
        });

    }, {
        root: null,
        rootMargin: `-${headerHeight + 10}px 0px -75% 0px`,
        threshold: 0
    });

    sections.forEach(section => spyObserver.observe(section));

    // Fallback: once the user reaches the bottom of the page, force
    // the last section's link active even if that section is too
    // short to ever cross the trigger line on its own.
    window.addEventListener('scroll', () => {

        const scrolledToBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

        if (scrolledToBottom && sections.length) {
            setActiveLink(sections[sections.length - 1].id);
        }

    });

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