/**
 * Chinmay Kumar Pramanik - Portfolio Logic
 * Theme: Database Administrator / Professional Hacker
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Terminal Typing Effect
    const terminalText = document.querySelector('.terminal-text');
    const text = "> Initializing System... Done. Accessing Chinmay_DB...";
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            terminalText.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    terminalText.innerHTML = ""; // Clear initial text
    typeWriter();

    // 2. Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Simple hamburger to "X" animation toggle
        hamburger.classList.toggle('toggle');
    });

    // Close mobile menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });

    // 3. Smooth Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
            }
        });
    }, observerOptions);

    // Apply reveal class to all sections and cards
    const revealElements = document.querySelectorAll('.section, .glass-card, .project-card');
    revealElements.forEach(el => {
        el.classList.add('reveal-hidden');
        observer.observe(el);
    });

    // 4. Testimonial Carousel Logic
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        currentSlide = (index + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    // Auto-cycle testimonials every 6 seconds
    let testimonialTimer = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 6000);

    // Manual dot navigation
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            clearInterval(testimonialTimer);
            showSlide(idx);
        });
    });

    // 5. Navbar Background Change on Scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 15, 20, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.4)';
        } else {
            navbar.style.background = 'rgba(10, 15, 20, 0.9)';
            navbar.style.boxShadow = 'none';
        }
    });

});

// Add these helper classes via JS for the