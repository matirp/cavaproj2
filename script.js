// Mobile Menu Toggle
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg', 'bg-background-dark/95');
        navbar.classList.remove('bg-background-dark/80');
    } else {
        navbar.classList.remove('shadow-lg', 'bg-background-dark/95');
        navbar.classList.add('bg-background-dark/80');
    }
});

// Simple Intersection Observer for scroll animations (if not using CSS only)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Target elements that need animation on scroll
document.querySelectorAll('section > div').forEach(section => {
    section.classList.add('opacity-0'); // Initial state
    observer.observe(section);
});
