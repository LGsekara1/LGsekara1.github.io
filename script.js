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
================================ */

function updateActiveNavLink() {

    // Height of the fixed header, used as the trigger offset
    const headerHeight = header.offsetHeight;

    // A little extra breathing room below the header
    const triggerOffset = headerHeight + 40;

    let currentSectionId = sections[0] ? sections[0].id : '';

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top + window.scrollY;

        if (window.scrollY + triggerOffset >= sectionTop) {
            currentSectionId = section.id;
        }

    });

    // Special-case: if the user has scrolled to (or near) the very
    // bottom of the page, force the last section to be active even
    // if its content doesn't reach the trigger line.
    const scrolledToBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    if (scrolledToBottom && sections.length) {
        currentSectionId = sections[sections.length - 1].id;
    }

    navLinks.forEach(link => {

        const linkTarget = link.getAttribute('href').replace('#', '');

        link.classList.toggle('active', linkTarget === currentSectionId);

    });

}

window.addEventListener('scroll', updateActiveNavLink);
window.addEventListener('resize', updateActiveNavLink);
window.addEventListener('load', updateActiveNavLink);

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