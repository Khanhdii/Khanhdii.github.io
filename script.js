// ========================================
// NAVBAR SCROLL EFFECT & MOBILE MENU
// ========================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Navbar shadow on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ========================================
// SCROLL SPY - ACTIVE NAV LINK
// ========================================
const sections = document.querySelectorAll('section[id], header[id]');

const observerOptions = {
    root: null,
    rootMargin: '-100px 0px -60% 0px',
    threshold: 0
};

const observerCallback = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
};

const sectionObserver = new IntersectionObserver(observerCallback, observerOptions);
sections.forEach(section => sectionObserver.observe(section));

// ========================================
// PUBLICATIONS FILTER
// ========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const pubCards = document.querySelectorAll('.pub-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        // Filter publications
        pubCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
                // Add fade-in animation
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 50);
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ========================================
// SCROLL FADE-IN ANIMATIONS
// ========================================
const fadeElements = document.querySelectorAll('.section, .card, .timeline-item');

const fadeObserverOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
};

const fadeObserverCallback = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
};

const fadeObserver = new IntersectionObserver(fadeObserverCallback, fadeObserverOptions);

fadeElements.forEach(element => {
    element.classList.add('fade-in');
    fadeObserver.observe(element);
});

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// DOWNLOAD CV BUTTONS (placeholder)
// ========================================
document.getElementById('downloadCV')?.addEventListener('click', (e) => {
    e.preventDefault();
    alert('CV download link will be added here!');
});

document.getElementById('downloadCVFooter')?.addEventListener('click', (e) => {
    e.preventDefault();
    alert('CV download link will be added here!');
});

// ========================================
// INITIALIZE - Set first nav link as active
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Set About as initially active
    document.querySelector('.nav-link[href="#about"]')?.classList.add('active');
    
    // Trigger initial scroll check
    window.dispatchEvent(new Event('scroll'));
});
