/**
 * NCB India - Main JavaScript
 * GIGW Compliant & Accessible
 */

(function() {
    'use strict';

    // DOM Ready
    document.addEventListener('DOMContentLoaded', function() {
        initNavbar();
        initSmoothScroll();
        initCounterAnimation();
        initScrollAnimations();
        initAccessibility();
    });

    /**
     * Navbar scroll effect
     */
    function initNavbar() {
        const navbar = document.querySelector('.navbar');
        let lastScroll = 0;

        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });

        // Close mobile menu on link click
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');

        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                if (window.innerWidth < 992) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: false
                    });
                    bsCollapse.hide();
                }
            });
        });
    }

    /**
     * Smooth scroll for anchor links
     */
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(function(link) {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Skip empty hash or just #
                if (href === '#' || href === '') {
                    return;
                }

                const target = document.querySelector(href);

                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });

                    // Update URL without jumping
                    if (history.pushState) {
                        history.pushState(null, null, href);
                    }
                }
            });
        });
    }

    /**
     * Animated counter for statistics
     */
    function initCounterAnimation() {
        const statNumbers = document.querySelectorAll('.stat-number');
        let animated = false;

        function animateCounter(element) {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;

            const timer = setInterval(function() {
                current += increment;
                if (current >= target) {
                    element.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current) + '+';
                }
            }, 16);
        }

        function checkScroll() {
            if (animated) return;

            const heroStats = document.querySelector('.hero-stats');
            if (heroStats) {
                const rect = heroStats.getBoundingClientRect();
                const windowHeight = window.innerHeight || document.documentElement.clientHeight;

                if (rect.top < windowHeight && rect.bottom > 0) {
                    animated = true;
                    statNumbers.forEach(function(stat) {
                        animateCounter(stat);
                    });
                }
            }
        }

        window.addEventListener('scroll', checkScroll);
        checkScroll(); // Check on load
    }

    /**
     * Scroll animations for elements
     */
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('.service-card, .initiative-card, .team-card, .feature-card, .news-item');

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        animatedElements.forEach(function(element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }

    /**
     * Accessibility enhancements
     */
    function initAccessibility() {
        // Skip to main content link
        const skipLink = document.querySelector('.skip-to-main');
        if (skipLink) {
            skipLink.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector('#main-content');
                if (target) {
                    target.focus();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }

        // Keyboard navigation for cards
        const interactiveCards = document.querySelectorAll('.service-card, .initiative-card');
        interactiveCards.forEach(function(card) {
            const link = card.querySelector('a');
            if (link) {
                card.setAttribute('tabindex', '0');
                card.setAttribute('role', 'button');
                card.setAttribute('aria-label', link.textContent.trim());

                card.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        link.click();
                    }
                });
            }
        });

        // ARIA labels for navigation
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(function(link) {
            if (link.getAttribute('aria-current') === 'page') {
                link.setAttribute('aria-label', link.textContent + ' (current page)');
            }
        });

        // Focus management for modals and dropdowns
        document.addEventListener('keydown', function(e) {
            // ESC key closes dropdowns
            if (e.key === 'Escape') {
                const openDropdown = document.querySelector('.navbar-collapse.show');
                if (openDropdown) {
                    const bsCollapse = bootstrap.Collapse.getInstance(openDropdown);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
            }
        });
    }

    /**
     * Utility: Debounce function
     */
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = function() {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Performance: Use debounce for scroll events
    const optimizedScrollHandler = debounce(function() {
        // Additional scroll handlers can be added here
    }, 10);

    window.addEventListener('scroll', optimizedScrollHandler);

})();
