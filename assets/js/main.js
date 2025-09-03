// Soulmate Drawing Art - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Fade in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Iframe loading handler
    const gameIframes = document.querySelectorAll('.game-iframe');
    gameIframes.forEach(iframe => {
        iframe.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Add loading indicator
        iframe.style.opacity = '0';
        iframe.style.transition = 'opacity 0.5s ease';
    });

    // Form validation (if forms exist)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                    showFieldError(field, 'This field is required');
                } else {
                    field.classList.remove('error');
                    hideFieldError(field);
                }
            });
            
            if (!isValid) {
                e.preventDefault();
            }
        });
    });

    // Add mystical particle effect
    createParticleEffect();
    
    // Soulmate drawing interaction
    initializeSoulmateFeatures();
});

// Utility functions
function showFieldError(field, message) {
    const errorElement = field.parentNode.querySelector('.field-error') || document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    if (!field.parentNode.querySelector('.field-error')) {
        field.parentNode.appendChild(errorElement);
    }
}

function hideFieldError(field) {
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// Particle effect for mystical theme
function createParticleEffect() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particles';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    canvas.style.opacity = '0.3';
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2,
            color: Math.random() > 0.5 ? '#7c3aed' : '#e11d48'
        };
    }
    
    function updateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((particle, index) => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            if (particle.x < 0 || particle.x > canvas.width || 
                particle.y < 0 || particle.y > canvas.height) {
                particles[index] = createParticle();
            }
            
            ctx.globalAlpha = particle.opacity;
            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });
        
        requestAnimationFrame(updateParticles);
    }
    
    resizeCanvas();
    
    // Create initial particles
    for (let i = 0; i < 50; i++) {
        particles.push(createParticle());
    }
    
    updateParticles();
    
    window.addEventListener('resize', resizeCanvas);
}

// Soulmate drawing specific features
function initializeSoulmateFeatures() {
    // Random mystical quotes
    const quotes = [
        "Your soulmate is looking for you too... ✨",
        "Love finds its way through the cosmos 🌟",
        "Every heart has its perfect match 💫",
        "The universe conspires to bring soulmates together 🔮",
        "Your love story is written in the stars ⭐"
    ];
    
    const quoteElements = document.querySelectorAll('.mystical-quote');
    quoteElements.forEach(element => {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        element.textContent = randomQuote;
    });
    
    // Soulmate drawing preview functionality
    const previewButtons = document.querySelectorAll('.preview-drawing');
    previewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            showSoulmatePreview();
        });
    });
}

function showSoulmatePreview() {
    // Create modal for soulmate drawing preview
    const modal = document.createElement('div');
    modal.className = 'soulmate-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <h2>Your Soulmate Awaits... 🔮</h2>
                <div class="drawing-preview">
                    <div class="mystical-glow"></div>
                    <p>Connecting with cosmic energies...</p>
                    <div class="loading"></div>
                </div>
                <p class="preview-text">Experience the magic of psychic soulmate drawings. Discover the face of your destined love through spiritual artistry.</p>
                <button class="btn btn-primary get-drawing">Get Your Soulmate Drawing</button>
            </div>
        </div>
    `;
    
    // Add modal styles
    const modalStyles = `
        .soulmate-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
        }
        .modal-overlay {
            background: rgba(0, 0, 0, 0.8);
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            backdrop-filter: blur(5px);
        }
        .modal-content {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            max-width: 500px;
            text-align: center;
            position: relative;
            box-shadow: 0 20px 40px rgba(124, 58, 237, 0.3);
        }
        .modal-close {
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #666;
        }
        .drawing-preview {
            margin: 2rem 0;
            padding: 2rem;
            background: linear-gradient(135deg, #fdf2f8, #f3e8ff);
            border-radius: 8px;
            position: relative;
        }
        .mystical-glow {
            width: 100px;
            height: 100px;
            margin: 0 auto;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(124, 58, 237, 0.3), rgba(225, 29, 72, 0.3));
            animation: pulse 2s infinite;
        }
        @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.7; }
            50% { transform: scale(1.1); opacity: 1; }
        }
        .preview-text {
            color: #666;
            margin: 1rem 0;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = modalStyles;
    document.head.appendChild(styleSheet);
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', () => modal.remove());
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) modal.remove();
    });
    
    // Animate modal appearance
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
        modal.style.transition = 'all 0.3s ease';
    }, 10);
}

// Analytics and tracking
function trackEvent(eventName, properties = {}) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
    
    if (typeof plausible !== 'undefined') {
        plausible(eventName, { props: properties });
    }
}

// Track user interactions
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn-primary')) {
        trackEvent('cta_click', { button: 'primary', text: e.target.textContent });
    }
    
    if (e.target.matches('.game-iframe')) {
        trackEvent('game_interaction', { iframe_src: e.target.src });
    }
    
    if (e.target.matches('a[href^="mailto:"]')) {
        trackEvent('contact_email', { email: e.target.href });
    }
});

// SEO and performance optimizations
function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.loading) {
            img.loading = 'lazy';
        }
        
        if (!img.alt) {
            img.alt = 'Soulmate drawing art - psychic spiritual portrait';
        }
    });
}

// Initialize optimizations
setTimeout(optimizeImages, 1000);