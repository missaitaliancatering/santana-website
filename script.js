/* ============================================
   CARLOS SANTANA - Interactive JavaScript
   ============================================ */

// ============================================
// DOM READY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initTypingEffect();
    initParallax();
    initScrollReveal();
    initTimelineScroll();
    initSmoothScroll();
    initScrollTop();
    initGalleryFilters();
    initAnimatedCounters();
    initVideoLazyLoad();
    initHoverEffects();
    initReducedMotion();
});

// ============================================
// TYPING EFFECT
// ============================================

function initTypingEffect() {
    var typingElement = document.getElementById('typing-effect');
    if (!typingElement) return;

    var text = "Carlos Santana: Il Maestro della Chitarra";
    var index = 0;
    var isDeleting = false;
    var speed = 100; // typing speed

    function typeWriter() {
        var displayText = isDeleting
            ? text.substring(0, index--)
            : text.substring(0, index++);

        typingElement.textContent = displayText;

        if (!isDeleting && index === text.length) {
            // Pause at end
            setTimeout(function() {
                isDeleting = true;
            }, 2000);
        } else if (isDeleting && index === 0) {
            // Stop after one cycle
            return;
        }

        setTimeout(typeWriter, speed);
    }

    // Start typing after a delay
    setTimeout(typeWriter, 1000);
}

// ============================================
// PARALLAX EFFECT
// ============================================

function initParallax() {
    var heroBackground = document.querySelector('.hero-background');
    if (!heroBackground) return;

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    function updateParallax() {
        var scrolled = window.pageYOffset;
        var rate = scrolled * -0.5;
        heroBackground.style.transform = 'translateY(' + rate + 'px)';
    }

    window.addEventListener('scroll', function() {
        requestAnimationFrame(updateParallax);
    });
}

// ============================================
// GALLERY FILTERS
// ============================================

function initGalleryFilters() {
    var filterButtons = document.querySelectorAll('.filter-btn');
    var galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });

            // Add active class to clicked button
            this.classList.add('active');

            var filterValue = this.getAttribute('data-filter');

            galleryItems.forEach(function(item) {
                var itemCategory = item.getAttribute('data-category');

                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                    // Re-trigger animation
                    item.classList.remove('visible');
                    setTimeout(function() {
                        item.classList.add('visible');
                    }, 100);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ============================================
// ANIMATED FACT COUNTERS
// ============================================

function initAnimatedCounters() {
    var factCards = document.querySelectorAll('.fact-card');

    var counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var numberElement = entry.target.querySelector('.fact-number');
                if (numberElement && !numberElement.classList.contains('animated')) {
                    numberElement.classList.add('animated');
                    var target = parseInt(numberElement.getAttribute('data-target')) || 0;
                    animateCounter(numberElement, 0, target, 2000);
                }
            }
        });
    }, {
        threshold: 0.5
    });

    factCards.forEach(function(card) {
        counterObserver.observe(card);
    });
}

function animateCounter(element, start, end, duration) {
    var startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        var progress = Math.min((currentTime - startTime) / duration, 1);
        var currentNumber = Math.floor(progress * (end - start) + start);
        element.textContent = currentNumber;

        if (progress < 1) {
            requestAnimationFrame(animation);
        }
    }

    requestAnimationFrame(animation);
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================

function initScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        document.querySelectorAll('.reveal, .album-card, .video-card, .gallery-item, .fact-card, .accordion-item').forEach(function(el) {
            el.classList.add('visible');
        });
        return;
    }
    
    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry, index) {
            if (entry.isIntersecting) {
                setTimeout(function() {
                    entry.target.classList.add('visible');
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe different elements with staggered delays
    var revealElements = document.querySelectorAll(
        '.album-card, .video-card, .gallery-item, .fact-card, .accordion-item, .timeline-item'
    );
    
    revealElements.forEach(function(el) {
        revealObserver.observe(el);
    });
}

// ============================================
// TIMELINE SCROLL ANIMATION
// ============================================

function initTimelineScroll() {
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    function checkTimelineVisibility() {
        var timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach(function(item, index) {
            var itemRect = item.getBoundingClientRect();
            var windowHeight = window.innerHeight;
            
            if (itemRect.top < windowHeight * 0.85 && !item.classList.contains('visible')) {
                if (prefersReducedMotion) {
                    item.classList.add('visible');
                } else {
                    setTimeout(function() {
                        item.classList.add('visible');
                    }, index * 150);
                }
            }
        });
    }
    
    if (!prefersReducedMotion) {
        // Check on scroll
        var ticking = false;
        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    checkTimelineVisibility();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }
    
    // Initial check
    checkTimelineVisibility();
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

function initSmoothScroll() {
    var scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            var targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            var targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                var headerOffset = 80;
                var elementPosition = targetElement.getBoundingClientRect().top;
                var offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                
                if (prefersReducedMotion) {
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'auto'
                    });
                } else {
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update URL without jump
                    history.pushState(null, null, targetId);
                }
                
                // Focus on target for accessibility
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus();
            }
        });
    });
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

function initScrollTop() {
    var scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top';
    scrollTopBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>';
    scrollTopBtn.setAttribute('aria-label', 'Torna su');
    scrollTopBtn.setAttribute('title', 'Torna su');
    document.body.appendChild(scrollTopBtn);
    
    var ticking = false;
    
    function updateScrollTopVisibility() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                updateScrollTopVisibility();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
    
    scrollTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            window.scrollTo({
                top: 0,
                behavior: 'auto'
            });
        } else {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
    
    // Initial check
    updateScrollTopVisibility();
}

// ============================================
// VIDEO LAZY LOADING
// ============================================

function initVideoLazyLoad() {
    var videos = document.querySelectorAll('.video-container iframe');
    
    // Add lazy loading attribute if supported
    videos.forEach(function(video) {
        video.setAttribute('loading', 'lazy');
        
        // Add click-to-play enhancement
        var container = video.closest('.video-container');
        if (container) {
            container.style.cursor = 'pointer';
        }
    });
}

// ============================================
// HOVER EFFECT ENHANCEMENTS
// ============================================

function initHoverEffects() {
    // Add subtle mouse move effect to hero background
    var hero = document.querySelector('.hero');
    
    if (hero) {
        hero.addEventListener('mousemove', function(e) {
            var rect = hero.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width;
            var y = (e.clientY - rect.top) / rect.height;
            
            var overlay = hero.querySelector('.hero-overlay');
            if (overlay) {
                var moveX = (x - 0.5) * 20;
                var moveY = (y - 0.5) * 20;
                overlay.style.transform = 'translate(' + moveX + 'px, ' + moveY + 'px)';
            }
        });
        
        hero.addEventListener('mouseleave', function() {
            var overlay = hero.querySelector('.hero-overlay');
            if (overlay) {
                overlay.style.transform = 'translate(0, 0)';
            }
        });
    }
    
    // Add parallax effect to gallery images on hover
    var galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(function(item) {
        item.addEventListener('mousemove', function(e) {
            var rect = item.getBoundingClientRect();
            var x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
            var y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
            
            var image = item.querySelector('.gallery-image');
            if (image) {
                image.style.transform = 'scale(1.1) translate(' + x + 'px, ' + y + 'px)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            var image = item.querySelector('.gallery-image');
            if (image) {
                image.style.transform = 'scale(1)';
            }
        });
    });
}

// ============================================
// REDUCED MOTION SUPPORT
// ============================================

function initReducedMotion() {
    var mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    function handleReducedMotionChange(e) {
        if (e.matches) {
            // Disable all animations
            document.documentElement.style.setProperty('--transition-smooth', 'all 0s ease');
            document.querySelectorAll('.reveal, .timeline-item, .album-card, .video-card, .gallery-item, .fact-card').forEach(function(el) {
                el.classList.add('visible');
            });
        }
    }
    
    mediaQuery.addEventListener('change', handleReducedMotionChange);
    handleReducedMotionChange(mediaQuery);
}

// ============================================
// KEYBOARD NAVIGATION ENHANCEMENTS
// ============================================

document.addEventListener('keydown', function(e) {
    // Escape key - close any open dialogs (future use)
    if (e.key === 'Escape') {
        // Placeholder for modal close functionality
    }
    
    // Home key - scroll to top
    if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // End key - scroll to bottom
    if (e.key === 'End') {
        e.preventDefault();
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for scroll/resize events
function debounce(func, wait) {
    var timeout;
    return function executedFunction() {
        var context = this;
        var args = arguments;
        var later = function() {
            clearTimeout(timeout);
            func.apply(context, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    var inThrottle;
    return function() {
        var args = arguments;
        var context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(function() {
                inThrottle = false;
            }, limit);
        }
    };
}

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Add focus visible styles dynamically
var focusVisibleStyle = document.createElement('style');
focusVisibleStyle.textContent = `
    :focus-visible {
        outline: 2px solid var(--accent-warm) !important;
        outline-offset: 2px !important;
    }
    
    :focus:not(:focus-visible) {
        outline: none !important;
    }
`;
document.head.appendChild(focusVisibleStyle);

// ============================================
// WINDOW RESIZE HANDLER
// ============================================

window.addEventListener('resize', debounce(function() {
    // Recalculate any position-dependent elements
    var heroOverlay = document.querySelector('.hero-overlay');
    if (heroOverlay) {
        heroOverlay.style.transform = 'translate(0, 0)';
    }
}, 250));

// ============================================
// ACCORDION TOGGLE
// ============================================

function toggleAccordion(header) {
    const item = header.parentElement;
    const isActive = item.classList.contains('active');

    // Close all items
    document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
    });

    // Toggle clicked item
    if (!isActive) {
        item.classList.add('active');
    }
}

function initAccordion() {
    // Add click event listeners to accordion headers (fallback for browsers without onclick support)
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', function() {
            toggleAccordion(this);
        });
    });
}

// ============================================
// PAGE LOAD ANIMATION
// ============================================

window.addEventListener('load', function() {
    // Remove any loading states
    document.body.classList.remove('loading');
    
    // Trigger initial animations
    var heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.animation = 'none';
        heroTitle.offsetHeight; // Trigger reflow
        heroTitle.style.animation = '';
    }
    
    // Initialize typing effect
    initTypingEffect();
    
    // Initialize accordion
    initAccordion();
});
