// Advanced Animations Manager
class AnimationManager {
    constructor() {
        this.animations = new Map();
        this.observers = [];
        this.init();
    }
    
    init() {
        // Initialize GSAP if available
        if (typeof gsap !== 'undefined') {
            this.initGSAPAnimations();
        }
        
        // Initialize scroll animations
        this.initScrollAnimations();
        
        // Initialize hover animations
        this.initHoverAnimations();
    }
    
    initGSAPAnimations() {
        // Hero section animations
        gsap.from('.hero-title', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.5
        });
        
        gsap.from('.hero-subtitle', {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.8
        });
        
        gsap.from('.hero-actions', {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 1.1
        });
        
        // Feature cards stagger animation
        gsap.from('.feature-card', {
            scrollTrigger: {
                trigger: '.features-grid',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        });
        
        // Phone mockup floating animation
        gsap.to('.phone-mockup', {
            y: 20,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
        });
    }
    
    initScrollAnimations() {
        // Create Intersection Observer for scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    // Add animation class based on data attribute
                    const animation = element.dataset.animation || 'fade-in';
                    element.classList.add(animation);
                    
                    // Remove observer after animation
                    observer.unobserve(element);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe all elements with data-animation attribute
        document.querySelectorAll('[data-animation]').forEach(el => {
            observer.observe(el);
        });
    }
    
    initHoverAnimations() {
        // Button hover effects
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                this.createRipple(e, button);
            });
        });
        
        // Card hover effects
        document.querySelectorAll('.feature-card, .pricing-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    createRipple(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            top: ${y}px;
            left: ${x}px;
            pointer-events: none;
        `;
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    // Text reveal animation
    textReveal(element) {
        const text = element.textContent;
        element.textContent = '';
        
        for (let i = 0; i < text.length; i++) {
            const span = document.createElement('span');
            span.textContent = text[i];
            span.style.opacity = '0';
            span.style.display = 'inline-block';
            span.style.animation = `textReveal 0.5s ease forwards ${i * 0.05}s`;
            element.appendChild(span);
        }
    }
    
    // Parallax effect
    initParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('[data-parallax]');
            
            parallaxElements.forEach(el => {
                const speed = el.dataset.speed || 0.5;
                const yPos = -(scrolled * speed);
                el.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
        });
    }
    
    // Typewriter effect
    typewriter(element, texts, speed = 100, delay = 2000) {
        let currentText = 0;
        let currentChar = 0;
        let isDeleting = false;
        let isEnd = false;
        
        function type() {
            const current = currentText % texts.length;
            const fullText = texts[current];
            
            if (isDeleting) {
                element.textContent = fullText.substring(0, currentChar - 1);
                currentChar--;
            } else {
                element.textContent = fullText.substring(0, currentChar + 1);
                currentChar++;
            }
            
            if (!isDeleting && currentChar === fullText.length) {
                isEnd = true;
                setTimeout(() => {
                    isDeleting = true;
                    type();
                }, delay);
            } else if (isDeleting && currentChar === 0) {
                isDeleting = false;
                currentText++;
                isEnd = false;
                setTimeout(type, 500);
            } else {
                const typeSpeed = isEnd ? delay : isDeleting ? speed / 2 : speed;
                setTimeout(type, typeSpeed);
            }
        }
        
        setTimeout(type, 500);
    }
}

// Initialize animation manager
document.addEventListener('DOMContentLoaded', () => {
    window.animationManager = new AnimationManager();
    
    // Initialize typewriter effect
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const texts = JSON.parse(typingElement.dataset.texts || '["AI Voice", "Natural Narration", "Hands-Free Control", "Smart Interactions"]');
        animationManager.typewriter(typingElement, texts);
    }
    
    // Initialize parallax
    animationManager.initParallax();
});