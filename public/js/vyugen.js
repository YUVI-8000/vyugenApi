// VYUGen API - Professional JavaScript Framework
document.addEventListener('DOMContentLoaded', function() {
    initializeVYUGen();
});

function initializeVYUGen() {
    initializeAnimations();
    initializeNavigation();
    initializeForms();
    initializeCards();
    initializePricing();
    
    console.log('VYUGen API Platform loaded successfully! 🚀');
}

// Initialize smooth animations
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    document.querySelectorAll('.card, .pipeline-card, .pricing-card, .team-card, .api-card, .use-case-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
    
    // Stagger animation for pricing cards
    document.querySelectorAll('.pricing-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // Stagger animation for team cards
    document.querySelectorAll('.team-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
    });
}

// Navigation enhancements
function initializeNavigation() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Navbar scroll effect
    let lastScrollTop = 0;
    window.addEventListener('scroll', throttle(function() {
        const navbar = document.querySelector('.navbar');
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(25, 135, 84, 0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = '';
            navbar.style.backdropFilter = '';
        }
        
        lastScrollTop = scrollTop;
    }, 10));
}

// Form enhancements
function initializeForms() {
    // Enhanced form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const submitBtn = this.querySelector('[type="submit"], .vyugen-btn');
            if (submitBtn && this.checkValidity !== false) {
                // Add loading state
                setButtonLoading(submitBtn, true);
                
                // Show success message after delay (for demo)
                setTimeout(() => {
                    if (this.action && !this.action.includes('#')) {
                        // Let form submit normally for real endpoints
                        return;
                    }
                    showToast('Request processed successfully!', 'success');
                    setButtonLoading(submitBtn, false);
                }, 2000);
            }
        });
    });
    
    // Input focus effects
    document.querySelectorAll('.form-control').forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Card interactions
function initializeCards() {
    // Enhanced hover effects for all cards
    document.querySelectorAll('.card, .pricing-card, .team-card, .api-card, .pipeline-card, .use-case-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });
    
    // Special effects for pricing cards
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Highlight popular badge
            const badge = this.querySelector('.popular-badge');
            if (badge) {
                badge.style.transform = 'translateX(-50%) scale(1.1)';
            }
            
            // Scale plan icon
            const icon = this.querySelector('.plan-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const badge = this.querySelector('.popular-badge');
            if (badge) {
                badge.style.transform = 'translateX(-50%) scale(1)';
            }
            
            const icon = this.querySelector('.plan-icon i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Pricing interactions
function initializePricing() {
    // Pricing button clicks
    document.querySelectorAll('.pricing-card .vyugen-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const plan = this.closest('.pricing-card').querySelector('h3').textContent;
            showToast(`${plan} plan selected! Redirecting to checkout...`, 'success');
            
            // Add sparkle effect
            createSparkleEffect(this);
            
            // Simulate redirect after delay
            setTimeout(() => {
                // In real app, redirect to payment processor
                showToast('Demo mode - no actual payment required', 'info');
            }, 2000);
        });
    });
}

// Utility Functions
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

function setButtonLoading(button, isLoading) {
    if (isLoading) {
        button.dataset.originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
        button.disabled = true;
        button.style.pointerEvents = 'none';
    } else {
        button.innerHTML = button.dataset.originalText || button.innerHTML;
        button.disabled = false;
        button.style.pointerEvents = '';
    }
}

function showToast(message, type = 'info', duration = 4000) {
    const toastContainer = getToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-${getToastIcon(type)} toast-icon"></i>
            <span class="toast-message">${message}</span>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    
    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Auto remove
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 300);
    }, duration);
}

function getToastContainer() {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            max-width: 400px;
        `;
        document.body.appendChild(container);
        
        // Add toast styles
        if (!document.querySelector('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                .toast-notification {
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
                    margin-bottom: 12px;
                    padding: 16px 20px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    transform: translateX(400px);
                    opacity: 0;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    border-left: 4px solid;
                    font-family: 'Inter', sans-serif;
                }
                .toast-notification.show {
                    transform: translateX(0);
                    opacity: 1;
                }
                .toast-success { border-left-color: #198754; }
                .toast-error { border-left-color: #dc3545; }
                .toast-warning { border-left-color: #ffc107; }
                .toast-info { border-left-color: #0dcaf0; }
                .toast-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    flex: 1;
                }
                .toast-icon {
                    font-size: 18px;
                }
                .toast-success .toast-icon { color: #198754; }
                .toast-error .toast-icon { color: #dc3545; }
                .toast-warning .toast-icon { color: #ffc107; }
                .toast-info .toast-icon { color: #0dcaf0; }
                .toast-message {
                    font-weight: 500;
                    color: #333;
                }
                .toast-close {
                    background: none;
                    border: none;
                    font-size: 20px;
                    cursor: pointer;
                    color: #999;
                    padding: 0;
                    margin-left: 16px;
                    transition: color 0.2s ease;
                }
                .toast-close:hover {
                    color: #666;
                }
            `;
            document.head.appendChild(style);
        }
    }
    return container;
}

function getToastIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || icons.info;
}

function createSparkleEffect(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: #ffc107;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top + rect.height/2}px;
        `;
        
        document.body.appendChild(sparkle);
        
        const angle = (i * 60) * Math.PI / 180;
        const distance = 50 + Math.random() * 30;
        
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { 
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`, 
                opacity: 0 
            }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => sparkle.remove();
    }
}

// Global API for external use
window.VYUGen = {
    showToast,
    setButtonLoading,
    createSparkleEffect
};

// Keep original function for backward compatibility
window.openImage = function(imageUrl) {
    window.open(imageUrl, '_blank');
};

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log(`🚀 VYUGen loaded in ${Math.round(perfData.loadEventEnd - perfData.fetchStart)}ms`);
    });
}
