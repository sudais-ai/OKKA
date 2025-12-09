// Demo Interactions - Enhanced for all pages

class DemoInteractions {
    constructor() {
        this.init();
    }
    
    init() {
        this.initSwipeDemo();
        this.initVoiceDemo();
        this.initThemeDemo();
        this.initFeatureAnimations();
        this.initFormInteractions();
        this.initScrollAnimations();
        this.initNavigation();
    }
    
    // Swipe demo functionality
    initSwipeDemo() {
        const swipeDemos = document.querySelectorAll('.swipe-demo, .card-stack');
        
        swipeDemos.forEach(demo => {
            let isDragging = false;
            let startX = 0;
            let currentX = 0;
            
            demo.addEventListener('mousedown', (e) => {
                isDragging = true;
                startX = e.clientX;
                demo.classList.add('dragging');
            });
            
            demo.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                
                currentX = e.clientX - startX;
                demo.style.transform = `translateX(${currentX}px)`;
                
                // Add resistance effect
                if (Math.abs(currentX) > 100) {
                    demo.style.opacity = '0.7';
                }
            });
            
            demo.addEventListener('mouseup', () => {
                if (!isDragging) return;
                
                isDragging = false;
                demo.classList.remove('dragging');
                
                // Swipe logic
                if (Math.abs(currentX) > 100) {
                    // Successful swipe
                    demo.style.transform = currentX > 0 
                        ? 'translateX(300px)' 
                        : 'translateX(-300px)';
                    demo.style.opacity = '0';
                    
                    // Reset after animation
                    setTimeout(() => {
                        demo.style.transform = 'translateX(0)';
                        demo.style.opacity = '1';
                        currentX = 0;
                    }, 300);
                } else {
                    // Return to position
                    demo.style.transform = 'translateX(0)';
                    demo.style.opacity = '1';
                }
            });
            
            demo.addEventListener('mouseleave', () => {
                if (isDragging) {
                    isDragging = false;
                    demo.classList.remove('dragging');
                    demo.style.transform = 'translateX(0)';
                    demo.style.opacity = '1';
                }
            });
            
            // Touch support
            demo.addEventListener('touchstart', (e) => {
                isDragging = true;
                startX = e.touches[0].clientX;
                demo.classList.add('dragging');
            });
            
            demo.addEventListener('touchmove', (e) => {
                if (!isDragging) return;
                currentX = e.touches[0].clientX - startX;
                demo.style.transform = `translateX(${currentX}px)`;
                
                if (Math.abs(currentX) > 100) {
                    demo.style.opacity = '0.7';
                }
            });
            
            demo.addEventListener('touchend', () => {
                isDragging = false;
                demo.classList.remove('dragging');
                
                if (Math.abs(currentX) > 100) {
                    demo.style.transform = currentX > 0 
                        ? 'translateX(300px)' 
                        : 'translateX(-300px)';
                    demo.style.opacity = '0';
                    
                    setTimeout(() => {
                        demo.style.transform = 'translateX(0)';
                        demo.style.opacity = '1';
                        currentX = 0;
                    }, 300);
                } else {
                    demo.style.transform = 'translateX(0)';
                    demo.style.opacity = '1';
                }
            });
        });
    }
    
    // Voice demo functionality
    initVoiceDemo() {
        const voiceDemos = document.querySelectorAll('.voice-demo, .mic-animation');
        
        voiceDemos.forEach(demo => {
            const waves = demo.querySelectorAll('.wave-animation span, .wave');
            
            // Animate waves
            const animateWaves = () => {
                waves.forEach((wave, index) => {
                    wave.style.animation = `wave 1.4s infinite ease-in-out ${index * 0.2}s`;
                });
            };
            
            // Start animation on hover
            demo.addEventListener('mouseenter', () => {
                animateWaves();
                
                // Add speaking text
                const speakingText = demo.querySelector('.demo-text');
                if (speakingText) {
                    speakingText.textContent = 'AI Speaking...';
                    speakingText.style.color = '#1d9bf0';
                }
            });
            
            demo.addEventListener('mouseleave', () => {
                // Stop animation
                waves.forEach(wave => {
                    wave.style.animation = 'none';
                });
                
                // Reset text
                const speakingText = demo.querySelector('.demo-text');
                if (speakingText) {
                    speakingText.textContent = 'AI Reading...';
                    speakingText.style.color = '';
                }
            });
            
            // Auto animation for demo
            setInterval(() => {
                if (Math.random() > 0.5) {
                    animateWaves();
                    
                    setTimeout(() => {
                        waves.forEach(wave => {
                            wave.style.animation = 'none';
                        });
                    }, 2000);
                }
            }, 4000);
        });
    }
    
    // Theme demo functionality
    initThemeDemo() {
        const themeDemos = document.querySelectorAll('.theme-demo, .theme-toggle-demo');
        
        themeDemos.forEach(demo => {
            let isDark = true;
            
            demo.addEventListener('click', () => {
                const sun = demo.querySelector('.sun');
                const moon = demo.querySelector('.moon');
                
                if (isDark) {
                    // Switch to light
                    if (sun) sun.style.opacity = '1';
                    if (moon) moon.style.opacity = '0.3';
                    demo.style.background = '#f5f5f5';
                } else {
                    // Switch to dark
                    if (sun) sun.style.opacity = '0.3';
                    if (moon) moon.style.opacity = '1';
                    demo.style.background = '#1a1a1a';
                }
                
                isDark = !isDark;
            });
            
            // Auto toggle for demo
            setInterval(() => {
                demo.click();
            }, 3000);
        });
    }
    
    // Feature animations
    initFeatureAnimations() {
        // Counter animations
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.target) || 100;
            const increment = target / 100;
            let current = 0;
            
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    const interval = setInterval(() => {
                        current += increment;
                        counter.textContent = Math.floor(current);
                        
                        if (current >= target) {
                            counter.textContent = target;
                            clearInterval(interval);
                        }
                    }, 20);
                    
                    observer.unobserve(counter);
                }
            });
            
            observer.observe(counter);
        });
        
        // Progress bars
        const progressBars = document.querySelectorAll('.progress-bar');
        
        progressBars.forEach(bar => {
            const width = bar.dataset.width || '100%';
            
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    bar.style.width = width;
                    observer.unobserve(bar);
                }
            });
            
            observer.observe(bar);
        });
    }
    
    // Form interactions
    initFormInteractions() {
        const forms = document.querySelectorAll('.contact-form, .newsletter-form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                // Focus effects
                input.addEventListener('focus', () => {
                    input.parentElement.classList.add('focused');
                });
                
                input.addEventListener('blur', () => {
                    input.parentElement.classList.remove('focused');
                    
                    // Validation
                    if (input.required && !input.value.trim()) {
                        input.classList.add('error');
                    } else {
                        input.classList.remove('error');
                    }
                });
                
                // Real-time validation
                input.addEventListener('input', () => {
                    if (input.type === 'email' && input.value) {
                        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
                        input.classList.toggle('valid', isValid);
                        input.classList.toggle('error', !isValid && input.value);
                    }
                });
            });
            
            // Form submission
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                let isValid = true;
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                // Show loading
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                
                // Simulate API call
                setTimeout(() => {
                    // Show success message
                    const successMsg = document.createElement('div');
                    successMsg.className = 'form-success-message';
                    successMsg.innerHTML = `
                        <i class="fas fa-check-circle"></i>
                        <h4>Message Sent Successfully!</h4>
                        <p>Thank you for your message. We'll get back to you soon.</p>
                    `;
                    
                    form.parentElement.appendChild(successMsg);
                    
                    // Reset form
                    form.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // Remove success message after 5 seconds
                    setTimeout(() => {
                        successMsg.remove();
                    }, 5000);
                }, 1500);
            });
        });
    }
    
    // Scroll animations
    initScrollAnimations() {
        // Parallax effect
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            document.querySelectorAll('[data-parallax]').forEach(element => {
                const speed = element.dataset.speed || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
            
            // Fade in elements on scroll
            document.querySelectorAll('.fade-on-scroll').forEach(element => {
                const rect = element.getBoundingClientRect();
                const isVisible = (rect.top <= window.innerHeight * 0.8);
                
                if (isVisible) {
                    element.classList.add('visible');
                }
            });
        });
        
        // Initialize fade on scroll elements
        document.querySelectorAll('.feature-card, .pricing-card, .testimonial').forEach(card => {
            card.classList.add('fade-on-scroll');
        });
    }
    
    // Navigation enhancements
    initNavigation() {
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Active navigation highlighting
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (pageYOffset >= sectionTop - 100) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
    
    // Particle effects for background
    initParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 80, density: { enable: true, value_area: 800 } },
                    color: { value: "#1d9bf0" },
                    shape: { type: "circle" },
                    opacity: { value: 0.5, random: true },
                    size: { value: 3, random: true },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: "#1d9bf0",
                        opacity: 0.2,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 2,
                        direction: "none",
                        random: true,
                        straight: false,
                        out_mode: "out"
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: {
                        onhover: { enable: true, mode: "repulse" },
                        onclick: { enable: true, mode: "push" }
                    }
                },
                retina_detect: true
            });
        }
    }
    
    // Typing animation
    initTypingAnimation() {
        const typingElements = document.querySelectorAll('.typing-text');
        
        typingElements.forEach(element => {
            const texts = JSON.parse(element.dataset.texts || '["AI Voice", "Natural Narration", "Hands-Free Control", "Smart Interactions"]');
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
                    }, 2000);
                } else if (isDeleting && currentChar === 0) {
                    isDeleting = false;
                    currentText++;
                    isEnd = false;
                    setTimeout(type, 500);
                } else {
                    const typeSpeed = isEnd ? 2000 : isDeleting ? 100 : 150;
                    setTimeout(type, typeSpeed);
                }
            }
            
            // Start typing after a delay
            setTimeout(type, 1000);
        });
    }
    
    // Initialize tooltips
    initTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        
        tooltipElements.forEach(element => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = element.dataset.tooltip;
            
            element.addEventListener('mouseenter', () => {
                document.body.appendChild(tooltip);
                
                const rect = element.getBoundingClientRect();
                tooltip.style.left = `${rect.left + rect.width / 2}px`;
                tooltip.style.top = `${rect.top - 40}px`;
                tooltip.style.transform = 'translateX(-50%)';
                tooltip.style.opacity = '1';
            });
            
            element.addEventListener('mouseleave', () => {
                tooltip.remove();
            });
        });
    }
    
    // Initialize demo controls
    initDemoControls() {
        // Auto-swipe toggle
        const autoSwipeBtn = document.getElementById('autoSwipeToggle');
        if (autoSwipeBtn) {
            let autoSwipeInterval;
            
            autoSwipeBtn.addEventListener('click', function() {
                const icon = this.querySelector('i');
                
                if (icon.classList.contains('fa-play')) {
                    icon.classList.remove('fa-play');
                    icon.classList.add('fa-pause');
                    
                    // Start auto-swipe
                    autoSwipeInterval = setInterval(() => {
                        // Simulate swipe
                        const cards = document.querySelectorAll('.card');
                        const activeCard = document.querySelector('.card.active');
                        if (activeCard) {
                            const nextIndex = (parseInt(activeCard.dataset.index) + 1) % cards.length;
                            // Trigger swipe animation
                        }
                    }, 3000);
                    
                    this.textContent = 'Stop Auto Swipe';
                } else {
                    icon.classList.remove('fa-pause');
                    icon.classList.add('fa-play');
                    
                    // Stop auto-swipe
                    clearInterval(autoSwipeInterval);
                    this.textContent = 'Start Auto Swipe';
                }
            });
        }
        
        // Reset demo
        const resetBtn = document.getElementById('resetDemo');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                // Reset all demo elements
                document.querySelectorAll('.card').forEach((card, index) => {
                    card.classList.remove('active', 'exiting');
                    card.style.transform = '';
                    card.style.opacity = '';
                    
                    if (index === 0) {
                        card.classList.add('active');
                    }
                });
                
                // Reset progress dots
                document.querySelectorAll('.dot').forEach((dot, index) => {
                    dot.classList.remove('active');
                    if (index === 0) {
                        dot.classList.add('active');
                    }
                });
                
                // Reset counters
                document.querySelectorAll('.action-btn').forEach(btn => {
                    btn.classList.remove('active');
                    const count = btn.dataset.count;
                    if (btn.querySelector('.count')) {
                        btn.querySelector('.count').textContent = formatCount(parseInt(count));
                    }
                });
                
                // Show notification
                showNotification('Demo reset successfully!');
            });
        }
        
        // Voice toggle
        const voiceToggle = document.getElementById('voiceToggle');
        if (voiceToggle) {
            voiceToggle.addEventListener('click', function() {
                const icon = this.querySelector('i');
                const isActive = icon.classList.contains('fa-microphone');
                
                if (isActive) {
                    icon.classList.remove('fa-microphone');
                    icon.classList.add('fa-microphone-slash');
                    // Mute voice
                    document.querySelectorAll('.ai-voice-container').forEach(container => {
                        container.style.opacity = '0.5';
                    });
                    showNotification('AI Voice Muted');
                } else {
                    icon.classList.remove('fa-microphone-slash');
                    icon.classList.add('fa-microphone');
                    // Unmute voice
                    document.querySelectorAll('.ai-voice-container').forEach(container => {
                        container.style.opacity = '1';
                    });
                    showNotification('AI Voice Activated');
                }
            });
        }
    }
}

// Helper functions
function formatCount(count) {
    if (count >= 1000000) {
        return (count / 1000000).toFixed(1) + 'M';
    } else if (count >= 1000) {
        return (count / 1000).toFixed(1) + 'K';
    }
    return count;
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-info-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.demoInteractions = new DemoInteractions();
});