document.addEventListener('DOMContentLoaded', () => {
    
    // Prevent browser from saving scroll position on refresh
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    // Force scroll to top
    window.scrollTo(0, 0);

    // --- 1. Audio Control ---
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');
    const startBtn = document.getElementById('start-btn');
    let isPlaying = false;

    function toggleMusic() {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.innerHTML = '🪈'; // Flute icon
            musicBtn.style.opacity = '0.6';
        } else {
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
            musicBtn.innerHTML = '🎶';
            musicBtn.style.opacity = '1';
        }
        isPlaying = !isPlaying;
    }

    musicBtn.addEventListener('click', toggleMusic);

    startBtn.addEventListener('click', () => {
        if (!isPlaying) toggleMusic();
        document.getElementById('letter-section').scrollIntoView({ behavior: 'smooth' });
    });


    // --- 2. Floating Particles (Stars & Petals) ---
    const particlesContainer = document.getElementById('particles-container');

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomly choose between a star or a lotus petal
        const isStar = Math.random() > 0.5;
        if (isStar) {
            particle.classList.add('star-particle');
            const size = Math.random() * 4 + 2; // 2px to 6px
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
        } else {
            particle.classList.add('petal-particle');
            const size = Math.random() * 15 + 10; // 10px to 25px
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
        }
        
        // Randomize position and duration
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 10; // 10s to 20s

        particle.style.left = `${left}vw`;
        particle.style.animationDuration = `${duration}s`;

        particlesContainer.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }

    // Create particles softly over time
    setInterval(createParticle, 600);


    // --- 3. Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .slide-up').forEach(el => observer.observe(el));


    // --- 4. Typing Effect ---
    const typingTextElement = document.getElementById('typing-text');
    const message = "My dearest friend, \n\nOn this beautiful day, I want to take a moment to honor the light you bring into this world. Your devotion, your kindness, and your gentle spirit are a blessing to everyone who knows you. Thank you for being such a pure soul. May your path always be illuminated by divine grace... ✨";
    let i = 0;
    let typingStarted = false;

    function typeWriter() {
        if (i < message.length) {
            const char = message.charAt(i);
            // Handle line breaks
            if (char === '\n') {
                typingTextElement.innerHTML = message.substring(0, i) + '<br><span class="cursor"></span>';
            } else {
                typingTextElement.innerHTML = message.substring(0, i + 1).replace(/\n/g, '<br>') + '<span class="cursor"></span>';
            }
            i++;
            setTimeout(typeWriter, 60);
        } else {
            typingTextElement.innerHTML = message.replace(/\n/g, '<br>') + '<span class="cursor"></span>';
        }
    }

    const typingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !typingStarted) {
                typingStarted = true;
                setTimeout(typeWriter, 800);
            }
        });
    }, { threshold: 0.5 });

    typingObserver.observe(document.getElementById('letter-section'));


    // --- 5. Flip Card Interaction ---
    const lazyCard = document.getElementById('lazy-card');
    lazyCard.addEventListener('click', () => {
        lazyCard.classList.toggle('flipped');
    });


    // --- 6. Interactive Night Sky Constellation ---
    const stars = document.querySelectorAll('.star-point');
    const popup = document.getElementById('memory-popup');
    const popupTitle = document.getElementById('memory-title');
    const popupDesc = document.getElementById('memory-desc');
    const closeBtn = document.getElementById('close-memory');

    stars.forEach(star => {
        star.addEventListener('click', (e) => {
            popupTitle.textContent = star.getAttribute('data-title');
            popupDesc.textContent = star.getAttribute('data-desc');
            popup.classList.remove('hidden');
            
            // Small timeout to allow transition to trigger
            setTimeout(() => {
                popup.classList.add('show');
            }, 10);
        });
    });

    closeBtn.addEventListener('click', () => {
        popup.classList.remove('show');
        setTimeout(() => {
            popup.classList.add('hidden');
        }, 300);
    });


    // --- 7. Surprise Reveal (Soft Gold/Lavender Confetti) ---
    const revealBtn = document.getElementById('reveal-btn');
    const hiddenBlessing = document.getElementById('hidden-blessing');

    revealBtn.addEventListener('click', () => {
        const duration = 4 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 4,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#FFD700', '#E6E6FA', '#ffffff'] // Gold, Lavender, White
            });
            confetti({
                particleCount: 4,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#FFD700', '#E6E6FA', '#ffffff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());

        revealBtn.style.display = 'none';
        hiddenBlessing.classList.remove('hidden');
        
        setTimeout(() => {
            hiddenBlessing.classList.add('show');
        }, 50);
        
        // Final soft burst
        setTimeout(() => {
            confetti({
                particleCount: 100,
                spread: 90,
                origin: { y: 0.7 },
                colors: ['#FFD700', '#E6E6FA', '#ffffff']
            });
        }, 500);
    });

});
