document.addEventListener('DOMContentLoaded', () => {

    // Intro Screen Logic
    const introScreen = document.getElementById('intro-screen');
    if (introScreen) {
        // Tắt intro sau 3 giây (1.5s cho animation + 1.5s delay)
        setTimeout(() => {
            introScreen.classList.add('fade-out');
            
            // Xóa element khỏi DOM sau khi animation CSS fade-out hoàn tất (0.8s)
            setTimeout(() => {
                introScreen.style.display = 'none';
            }, 800);
        }, 3000);
    }

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // Typing Effect
    const textToType = "Frontend Developer & IT Helpdesk";
    const typingElement = document.querySelector('.typing-text');
    let typeIndex = 0;

    function typeEffect() {
        if (typeIndex < textToType.length) {
            typingElement.textContent += textToType.charAt(typeIndex);
            typeIndex++;
            setTimeout(typeEffect, 100); // Adjust typing speed here
        }
    }

    // Start typing effect after a slight delay
    setTimeout(typeEffect, 1000);

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle'); // Optional: for hamburger animation
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });
});
