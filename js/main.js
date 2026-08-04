/* ============================================================
   CHABATRADING.COM - MAIN JAVASCRIPT
   Core functionality, Navigation, Forms, Interactions
   ============================================================ */

(function() {
    'use strict';

    /* ============================================================
       PAGE LOADER
       ============================================================ */
    window.addEventListener('load', function() {
        const loader = document.querySelector('.loader');
        if (loader) {
            setTimeout(function() {
                loader.classList.add('hidden');
                setTimeout(function() {
                    if (loader.parentNode) {
                        loader.parentNode.removeChild(loader);
                    }
                }, 500);
            }, 1000);
        }
    });

    /* ============================================================
       HEADER SCROLL BEHAVIOR
       ============================================================ */
    const header = document.querySelector('.site-header');
    let lastScroll = 0;

    function handleHeaderScroll() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 60) {
            if (header) header.classList.add('scrolled');
        } else {
            if (header) header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });

    /* ============================================================
       MOBILE NAVIGATION TOGGLE
       ============================================================ */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', function() {
            mobileToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile nav on link click
        mainNav.querySelectorAll('.nav-link').forEach(function(link) {
            link.addEventListener('click', function() {
                if (mainNav.classList.contains('active')) {
                    mobileToggle.classList.remove('active');
                    mainNav.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });

        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mainNav.classList.contains('active')) {
                mobileToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    /* ============================================================
       ACTIVE NAVIGATION LINK
       ============================================================ */
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(function(link) {
            const linkHref = link.getAttribute('href');
            if (linkHref === currentPage ||
                (currentPage === '' && linkHref === 'index.html') ||
                (currentPage === 'index.html' && linkHref === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    setActiveNavLink();

    /* ============================================================
       SMOOTH SCROLL FOR ANCHOR LINKS
       ============================================================ */
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ============================================================
       BACK TO TOP BUTTON
       ============================================================ */
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }, { passive: true });

        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ============================================================
       ANIMATED COUNTERS
       ============================================================ */
    function animateCounter(element, target, duration) {
        duration = duration || 2000;
        const start = 0;
        const startTime = performance.now();
        const isFloat = target % 1 !== 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = start + (target - start) * easeOut;

            element.textContent = isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = isFloat ? target.toFixed(1) : target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }

    /* ============================================================
       INTERSECTION OBSERVER FOR SCROLL REVEALS
       ============================================================ */
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Counter animation when in view
                if (entry.target.classList.contains('counter')) {
                    const target = parseFloat(entry.target.getAttribute('data-target'));
                    if (!isNaN(target)) {
                        animateCounter(entry.target, target, 2000);
                    }
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal, .reveal-fade, .reveal-left, .reveal-right, .reveal-scale, .counter').forEach(function(el) {
        observer.observe(el);
    });

    /* ============================================================
       TABS FUNCTIONALITY
       ============================================================ */
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-tab');
            const tabContainer = this.closest('.tabs-container') || document;

            tabContainer.querySelectorAll('.tab-button').forEach(function(btn) {
                btn.classList.remove('active');
            });
            tabContainer.querySelectorAll('.tab-content').forEach(function(content) {
                content.classList.remove('active');
            });

            this.classList.add('active');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    /* ============================================================
       ACCORDION FUNCTIONALITY
       ============================================================ */
    const accordions = document.querySelectorAll('.accordion');
    accordions.forEach(function(accordion) {
        const header = accordion.querySelector('.accordion-header');
        if (header) {
            header.addEventListener('click', function() {
                const isActive = accordion.classList.contains('active');

                // Close all others (single-open behavior)
                accordions.forEach(function(acc) {
                    acc.classList.remove('active');
                });

                if (!isActive) {
                    accordion.classList.add('active');
                }
            });
        }
    });

    /* ============================================================
       CONTACT FORM HANDLING
       ============================================================ */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton ? submitButton.innerHTML : '';

            if (submitButton) {
                submitButton.innerHTML = '<span>Sending...</span>';
                submitButton.disabled = true;
            }

            // Simulate submission (replace with real backend call)
            setTimeout(function() {
                showToast('Message sent successfully! We will respond within 24 hours.', 'success');
                contactForm.reset();

                if (submitButton) {
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                }
            }, 1500);
        });
    }

    /* ============================================================
       TOAST NOTIFICATION
       ============================================================ */
    window.showToast = function(message, type) {
        type = type || 'success';
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.setAttribute('role', 'alert');

        const iconMap = {
            success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
            error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
            info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
        };

        toast.innerHTML =
            '<div class="toast-icon">' + (iconMap[type] || iconMap.success) + '</div>' +
            '<div class="toast-message">' + message + '</div>';

        document.body.appendChild(toast);

        setTimeout(function() {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 5000);
    };

    /* ============================================================
       RIPPLE EFFECT
       ============================================================ */
    document.querySelectorAll('.btn, .nav-link').forEach(function(element) {
        element.classList.add('ripple');
    });

    /* ============================================================
       PARALLAX BACKGROUND
       ============================================================ */
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            parallaxElements.forEach(function(el) {
                const speed = parseFloat(el.getAttribute('data-parallax')) || 0.5;
                const yPos = -(scrolled * speed);
                el.style.transform = 'translate3d(0, ' + yPos + 'px, 0)';
            });
        }, { passive: true });
    }

    /* ============================================================
       LAZY LOAD IMAGES
       ============================================================ */
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(function(img) {
            imageObserver.observe(img);
        });
    }

    /* ============================================================
       NEWSLETTER FORM
       ============================================================ */
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                showToast('Thank you for subscribing to our newsletter!', 'success');
                form.reset();
            }
        });
    });

    /* ============================================================
       SEARCH FUNCTIONALITY (Placeholder)
       ============================================================ */
    const searchTriggers = document.querySelectorAll('[data-search-trigger]');
    searchTriggers.forEach(function(trigger) {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('Search functionality coming soon.', 'info');
        });
    });

    /* ============================================================
       EXTERNAL LINK WARNING
       ============================================================ */
    document.querySelectorAll('a[href^="http"]').forEach(function(link) {
        if (link.host !== window.location.host && !link.hasAttribute('data-no-warning')) {
            link.setAttribute('rel', 'noopener noreferrer');
            link.setAttribute('target', '_blank');
        }
    });

    /* ============================================================
       PERFORMANCE: PASSIVE SCROLL LISTENERS
       ============================================================ */
    let ticking = false;

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                handleHeaderScroll();
                ticking = false;
            });
            ticking = true;
        }
    }

    /* ============================================================
       KEYBOARD SHORTCUTS
       ============================================================ */
    document.addEventListener('keydown', function(e) {
        // Press "/" to focus search (when available)
        if (e.key === '/' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            const searchInput = document.querySelector('[data-search-input]');
            if (searchInput) searchInput.focus();
        }

        // Press "g" then "h" to go home
        if (e.key === 'g') {
            document.addEventListener('keydown', function handler(e2) {
                if (e2.key === 'h') {
                    window.location.href = 'index.html';
                }
                document.removeEventListener('keydown', handler);
            }, { once: true });
        }
    });

    /* ============================================================
       CONSOLE EASTER EGG
       ============================================================ */
    if (window.console && console.log) {
        const styles = [
            'background: linear-gradient(135deg, #00f0ff, #0066ff)',
            'color: white',
            'padding: 12px 24px',
            'font-size: 14px',
            'font-weight: bold',
            'border-radius: 4px'
        ].join(';');

        console.log('%cchabatrading.com', styles);
        console.log('%c>> Engineering the future. Privately. Elegantly. <<', 'color: #00f0ff; font-style: italic;');
        console.log('%cWant to join the team? Drop us a line: contact@chabatrading.com', 'color: #a8b8d0;');
    }

    /* ============================================================
       INIT
       ============================================================ */
    console.info('[Chabatrading] Core systems initialized.');

})();