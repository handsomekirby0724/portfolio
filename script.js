document.addEventListener('DOMContentLoaded', () => {
    // Typewriter Effect for Hero Section
    const typewriterText = "Computer Science // Artificial Intelligence // Robotics";
    const typeWriterElement = document.getElementById('typewriter');
    let i = 0;

    function typeWriter() {
        if (i < typewriterText.length) {
            typeWriterElement.innerHTML += typewriterText.charAt(i);
            i++;
            setTimeout(typeWriter, 50); // Speed of typing
        }
    }

    // Start typing effect after a short delay
    setTimeout(typeWriter, 1000);

    // Intersection Observer for Fade-In Elements
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once it has become visible
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up');
    fadeElements.forEach(el => observer.observe(el));

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Binary Rain Effect
    const binaryElement = document.querySelector('.binary-rain');
    if (binaryElement) {
        setInterval(() => {
            const chars = '01';
            let newText = '';
            for (let j = 0; j < 40; j++) {
                newText += chars.charAt(Math.floor(Math.random() * chars.length));
                if ((j + 1) % 8 === 0) newText += ' ';
            }
            binaryElement.textContent = newText;
        }, 150); // Update speed
    }
});
