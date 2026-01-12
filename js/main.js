// ===================================
// Dynamic Footer Year
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Initialize animations
    initAnimations();

    // Make project cards clickable
    initProjectCards();
});

// ===================================
// Intersection Observer for Fade-in Animations
// ===================================
function initAnimations() {
    // Configuration for Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    // Create the observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing after animation triggers
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with fade-in class
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// ===================================
// Optional: Image Loading States
// ===================================
function handleImageLoading() {
    const images = document.querySelectorAll('.project-image');

    images.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });

            img.addEventListener('error', () => {
                console.error('Failed to load image:', img.src);
            });
        }
    });
}

// Initialize image loading states if images exist
if (document.querySelectorAll('.project-image').length > 0) {
    handleImageLoading();
}

// ===================================
// Make Project Cards Clickable
// ===================================
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card[data-href]');

    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't navigate if clicking on a link within the card
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                return;
            }

            const href = card.getAttribute('data-href');
            if (href) {
                window.location.href = href;
            }
        });
    });
}
