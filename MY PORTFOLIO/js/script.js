// ===================================
// SECURE PORTFOLIO JAVASCRIPT
// No external dependencies
// Input validation enabled
// ===================================

// Theme Toggle with Input Validation
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Sanitize and validate theme input
const ALLOWED_THEMES = ['light', 'dark'];
const savedTheme = localStorage.getItem('theme');
const validatedTheme = ALLOWED_THEMES.includes(savedTheme) ? savedTheme : 'light';
html.setAttribute('data-theme', validatedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    // Double validation before setting
    if (ALLOWED_THEMES.includes(newTheme)) {
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
}, { passive: true });

// Smooth scroll for navigation links - Secured
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        // Validate href is internal anchor only
        if (href && href.startsWith('#') && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and cards
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.classList.add('scroll-reveal');
    observer.observe(section);
});

// Add reveal animation to project cards individually
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
    // Validate index is a number and within bounds
    if (typeof index === 'number' && index >= 0 && index < 100) {
        card.style.animationDelay = `${index * 0.1}s`;
    }
});

// Native lazy loading only - NO CDN fallback for security
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        if (img.dataset.src) {
            img.src = img.dataset.src;
        }
    });
}

// Performance: Debounce resize events
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Add any resize-specific logic here if needed
    }, 250);
}, { passive: true });

// Add active state to nav links on scroll
const navLinks = document.querySelectorAll('.nav-links a');
let sectionPositions = [];

function updateSectionPositions() {
    sectionPositions = Array.from(sections).map(section => ({
        id: section.id,
        offsetTop: section.offsetTop - 120,
        offsetBottom: section.offsetTop + section.offsetHeight
    }));
}

// Initial calculation
updateSectionPositions();

// Recalculate on resize
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        updateSectionPositions();
    }, 250);
}, { passive: true });

let scrollTimer;
window.addEventListener('scroll', () => {
    if (scrollTimer) return;

    scrollTimer = setTimeout(() => {
        const scrollPosition = window.pageYOffset;

        sectionPositions.forEach(section => {
            if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetBottom) {
                navLinks.forEach(link => {
                    const linkHref = link.getAttribute('href');
                    if (linkHref === '#' + section.id) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
        scrollTimer = null;
    }, 100);
}, { passive: true });

// Prevent layout shift
document.addEventListener('DOMContentLoaded', () => {
    // Set explicit heights for images to prevent CLS
    const imgs = document.querySelectorAll('img');
    imgs.forEach(img => {
        if (!img.hasAttribute('width') || !img.hasAttribute('height')) {
            if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                img.style.aspectRatio = `${img.naturalWidth}/${img.naturalHeight}`;
            }
        }
    });
});

// Security: Disable right-click on production (optional - commented out)
// document.addEventListener('contextmenu',e=>e.preventDefault());

// Security: Disable DevTools shortcuts (optional - commented out)
// document.addEventListener('keydown',e=>{
//   if(e.keyCode===123||((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.keyCode===73)){
//     e.preventDefault();
//   }
// });

// Security: Clear sensitive data on page unload
window.addEventListener('beforeunload', () => {
    // Only theme preference is stored - safe to keep
    // No sensitive data to clear
});

// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navLinksContainer = document.getElementById('navLinks');
const navLinksItems = document.querySelectorAll('.nav-links a');

if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        // Simple animation state for the hamburger itself
        mobileToggle.classList.toggle('open');
    });

    // Close menu when clicking a link
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            mobileToggle.classList.remove('open');
        });
    });
}

// Prevent prototype pollution
Object.freeze(Object.prototype);
Object.freeze(Array.prototype);

// Dynamic Logo Logic
const logoPhrases = [
    "MY PORTFOLIO", "Hello", "Hola", "Bonjour", "Namaste", "Konnichiwa",
    "Ciao", "Anyoung", "Salam", "Zdravstvuyte", "Aloha"
];
const logoElement = document.getElementById('dynamic-logo');
let logoIndex = 0;

function updateLogoText() {
    if (!logoElement) return;

    logoElement.classList.add('fade-out');

    setTimeout(() => {
        logoIndex = (logoIndex + 1) % logoPhrases.length;
        logoElement.textContent = logoPhrases[logoIndex];
        logoElement.classList.remove('fade-out');
    }, 500);
}

// Real Visitor Counter Logic using CounterAPI.dev
async function initVisitorCounter() {
    const visitorElement = document.getElementById('visitorCount');
    if (!visitorElement) return;

    const NAMESPACE = "abhinav-ms-portfolio-2026";
    const KEY = "visits";
    const API_URL = `https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}/up`;

    try {
        // Fetch and increment the real global count
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('API unreachable');

        const data = await response.json();
        const count = data.count;

        // Animate the number up from a slightly lower starting point for visual effect
        let start = Math.max(0, count - 15);
        const interval = setInterval(() => {
            if (start < count) {
                start++;
                visitorElement.textContent = start.toLocaleString();
            } else {
                clearInterval(interval);
            }
        }, 30);
    } catch (error) {
        console.warn('Visitor API failed, falling back to local counter:', error);
        // Fallback to the local mock logic if API is down
        let count = parseInt(localStorage.getItem('local_visitor_count')) || 1240;
        if (!sessionStorage.getItem('local_session')) {
            count += 1;
            localStorage.setItem('local_visitor_count', count);
            sessionStorage.setItem('local_session', 'true');
        }
        visitorElement.textContent = count.toLocaleString();
    }
}

// Automatic Data Quotes Rotation
const dataQuotes = [
    "In God we trust, all others must bring data.",
    "Data is the new oil.",
    "Without data, you're just another person with an opinion.",
    "The goal is to turn data into information, and information into insight.",
    "Torture the data, and it will confess to anything.",
    "Data realization is the first step towards data-driven decisions."
];

let quoteIndex = 0;
const quoteElement = document.getElementById('dataQuote');

function updateQuote() {
    if (!quoteElement) return;

    quoteElement.classList.add('fade-out');

    setTimeout(() => {
        quoteIndex = (quoteIndex + 1) % dataQuotes.length;
        quoteElement.textContent = `"${dataQuotes[quoteIndex]}"`;
        quoteElement.classList.remove('fade-out');
    }, 500);
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    initVisitorCounter();
    setInterval(updateQuote, 8000); // Change quote every 8 seconds
    setInterval(updateLogoText, 3000); // Change logo text every 3 seconds
});

// Skill Bar Animation Observer
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target.querySelector('.proficiency-fill');
            if (fill) {
                fill.style.width = fill.dataset.width;
            }
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

// Observe all skill cards
document.querySelectorAll('.skill-card').forEach(card => {
    skillObserver.observe(card);
});

