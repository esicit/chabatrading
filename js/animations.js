/* ============================================================
   CHABATRADING.COM - ANIMATIONS JAVASCRIPT
   Scroll effects, Text effects, Visual enhancements
   ============================================================ */

(function() {
    'use strict';

    /* ============================================================
       PARALLAX SCROLL EFFECT
       ============================================================ */
    function initParallax() {
        const elements = document.querySelectorAll('[data-parallax]');
        if (elements.length === 0) return;

        let ticking = false;

        function updateParallax() {
            const scrolled = window.pageYOffset;
            elements.forEach(function(el) {
                const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0.3;
                const offset = scrolled * speed;
                el.style.transform = 'translate3d(0, ' + offset + 'px, 0)';
            });
            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }, { passive: true });
    }

    /* ============================================================
       TYPEWRITER EFFECT
       ============================================================ */
    function initTypewriter() {
        const elements = document.querySelectorAll('[data-typewriter]');
        elements.forEach(function(el) {
            const text = el.getAttribute('data-typewriter');
            const speed = parseInt(el.getAttribute('data-typewriter-speed')) || 80;
            let i = 0;

            el.textContent = '';
            el.style.borderRight = '2px solid var(--accent-cyan)';

            function type() {
                if (i < text.length) {
                    el.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else {
                    // Remove cursor after delay
                    setTimeout(function() {
                        el.style.borderRight = 'none';
                    }, 1000);
                }
            }

            // Start when in view
            const obs = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        type();
                        obs.unobserve(el);
                    }
                });
            }, { threshold: 0.5 });

            obs.observe(el);
        });
    }

    /* ============================================================
       COUNTER ANIMATION (reusable)
       ============================================================ */
    function animateNumber(element, start, end, duration, suffix, prefix) {
        suffix = suffix || '';
        prefix = prefix || '';
        const startTime = performance.now();
        const isDecimal = end % 1 !== 0;

        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = start + (end - start) * easeOut;

            element.textContent = prefix +
                (isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString()) +
                suffix;

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }

        requestAnimationFrame(step);
    }

    function initCounters() {
        const counters = document.querySelectorAll('[data-counter]');
        counters.forEach(function(counter) {
            const target = parseFloat(counter.getAttribute('data-counter'));
            const suffix = counter.getAttribute('data-counter-suffix') || '';
            const prefix = counter.getAttribute('data-counter-prefix') || '';
            const duration = parseInt(counter.getAttribute('data-counter-duration')) || 2000;

            const obs = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        animateNumber(counter, 0, target, duration, suffix, prefix);
                        obs.unobserve(counter);
                    }
                });
            }, { threshold: 0.5 });

            obs.observe(counter);
        });
    }

    /* ============================================================
       TILT EFFECT (3D Card hover)
       ============================================================ */
    function initTilt() {
        const cards = document.querySelectorAll('[data-tilt]');
        cards.forEach(function(card) {
            const intensity = parseFloat(card.getAttribute('data-tilt-intensity')) || 10;

            card.addEventListener('mousemove', function(e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -intensity;
                const rotateY = ((x - centerX) / centerX) * intensity;

                card.style.transform =
                    'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale3d(1.02, 1.02, 1.02)';
            });

            card.addEventListener('mouseleave', function() {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });
    }

    /* ============================================================
       MAGNETIC BUTTON EFFECT
       ============================================================ */
    function initMagnetic() {
        const buttons = document.querySelectorAll('[data-magnetic]');
        buttons.forEach(function(btn) {
            const strength = parseFloat(btn.getAttribute('data-magnetic-strength')) || 0.3;

            btn.addEventListener('mousemove', function(e) {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = 'translate(' + (x * strength) + 'px, ' + (y * strength) + 'px)';
            });

            btn.addEventListener('mouseleave', function() {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }

    /* ============================================================
       SCROLL PROGRESS BAR
       ============================================================ */
    function initScrollProgress() {
        const progressBar = document.querySelector('.scroll-progress');
        if (!progressBar) return;

        function updateProgress() {
            const winHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.pageYOffset / winHeight) * 100;
            progressBar.style.width = progress + '%';
        }

        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
    }

    /* ============================================================
       READING PROGRESS BAR (For long articles)
       ============================================================ */
    function initReadingProgress() {
        const articles = document.querySelectorAll('[data-reading-progress]');
        articles.forEach(function(article) {
            const progress = document.createElement('div');
            progress.className = 'reading-progress-bar';
            progress.style.cssText =
                'position: fixed; top: 0; left: 0; height: 3px; ' +
                'background: var(--gradient-primary); z-index: 9999; ' +
                'width: 0; transition: width 0.1s ease; box-shadow: var(--glow-cyan);';
            document.body.appendChild(progress);

            function updateReadingProgress() {
                const articleTop = article.getBoundingClientRect().top;
                const articleHeight = article.offsetHeight;
                const winHeight = window.innerHeight;
                const scrolled = -articleTop;
                const total = articleHeight - winHeight;
                const percentage = Math.min(Math.max((scrolled / total) * 100, 0), 100);
                progress.style.width = percentage + '%';
            }

            window.addEventListener('scroll', updateReadingProgress, { passive: true });
        });
    }

    /* ============================================================
       STAGGERED ANIMATIONS
       ============================================================ */
    function initStaggeredAnimations() {
        const groups = document.querySelectorAll('[data-stagger]');
        groups.forEach(function(group) {
            const children = group.children;
            const delay = parseInt(group.getAttribute('data-stagger-delay')) || 100;

            Array.from(children).forEach(function(child, index) {
                child.style.animationDelay = (index * delay) + 'ms';
            });
        });
    }

    /* ============================================================
       CURSOR FOLLOW EFFECT (Custom cursor)
       ============================================================ */
    function initCustomCursor() {
        if (!window.matchMedia('(pointer: fine)').matches) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.innerHTML = '<div class="cursor-dot"></div><div class="cursor-ring"></div>';
        cursor.style.cssText =
            'position: fixed; pointer-events: none; z-index: 9999; ' +
            'top: 0; left: 0; mix-blend-mode: difference;';
        document.body.appendChild(cursor);

        // Inject cursor styles if not present
        if (!document.getElementById('custom-cursor-styles')) {
            const style = document.createElement('style');
            style.id = 'custom-cursor-styles';
            style.textContent =
                '.custom-cursor .cursor-dot {' +
                'position: absolute; top: -4px; left: -4px;' +
                'width: 8px; height: 8px; background: var(--accent-cyan);' +
                'border-radius: 50%; transition: transform 0.1s ease;' +
                'box-shadow: 0 0 8px var(--accent-cyan);' +
                '}' +
                '.custom-cursor .cursor-ring {' +
                'position: absolute; top: -16px; left: -16px;' +
                'width: 32px; height: 32px; border: 1px solid var(--accent-cyan);' +
                'border-radius: 50%; transition: all 0.15s ease;' +
                'opacity: 0.5;' +
                '}' +
                '.custom-cursor.hover .cursor-ring {' +
                'transform: scale(2); opacity: 0.2;' +
                '}' +
                '@media (pointer: coarse) { .custom-cursor { display: none; } }';
            document.head.appendChild(style);
        }

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', function(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function renderCursor() {
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;
            cursor.style.transform = 'translate(' + cursorX + 'px, ' + cursorY + 'px)';
            requestAnimationFrame(renderCursor);
        }
        renderCursor();

        // Hover effect on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, [data-magnetic], input, textarea');
        interactiveElements.forEach(function(el) {
            el.addEventListener('mouseenter', function() { cursor.classList.add('hover'); });
            el.addEventListener('mouseleave', function() { cursor.classList.remove('hover'); });
        });
    }

    /* ============================================================
       GLOWING DOT CURSOR
       ============================================================ */
    function initGlowEffect() {
        const glowElements = document.querySelectorAll('[data-glow]');
        glowElements.forEach(function(el) {
            el.addEventListener('mousemove', function(e) {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                el.style.setProperty('--mouse-x', x + 'px');
                el.style.setProperty('--mouse-y', y + 'px');
            });
        });
    }

    /* ============================================================
       AUTO-HIDE NAVIGATION ON SCROLL
       ============================================================ */
    function initAutoHideNav() {
        const header = document.querySelector('[data-auto-hide]');
        if (!header) return;

        let lastScroll = 0;
        let isHidden = false;

        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;

            if (currentScroll > lastScroll && currentScroll > 100) {
                // Scrolling down - hide
                if (!isHidden) {
                    header.style.transform = 'translateY(-100%)';
                    isHidden = true;
                }
            } else {
                // Scrolling up - show
                if (isHidden) {
                    header.style.transform = 'translateY(0)';
                    isHidden = false;
                }
            }

            lastScroll = currentScroll;
        }, { passive: true });
    }

    /* ============================================================
       KEYBOARD NAVIGATION FOR CAROUSELS
       ============================================================ */
    function initKeyboardNav() {
        document.querySelectorAll('[data-carousel]').forEach(function(carousel) {
            carousel.setAttribute('tabindex', '0');
            carousel.addEventListener('keydown', function(e) {
                if (e.key === 'ArrowLeft') {
                    carousel.dispatchEvent(new CustomEvent('prev'));
                } else if (e.key === 'ArrowRight') {
                    carousel.dispatchEvent(new CustomEvent('next'));
                }
            });
        });
    }

    /* ============================================================
       COPY TO CLIPBOARD
       ============================================================ */
    function initCopyButtons() {
        document.querySelectorAll('[data-copy]').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const text = this.getAttribute('data-copy');
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(text).then(function() {
                        if (window.showToast) {
                            window.showToast('Copied to clipboard!', 'success');
                        }
                    });
                } else {
                    // Fallback
                    const textarea = document.createElement('textarea');
                    textarea.value = text;
                    document.body.appendChild(textarea);
                    textarea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textarea);
                    if (window.showToast) {
                        window.showToast('Copied to clipboard!', 'success');
                    }
                }
            });
        });
    }

    /* ============================================================
       TOOLTIPS
       ============================================================ */
    function initTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        tooltipElements.forEach(function(el) {
            const tooltipText = el.getAttribute('data-tooltip');
            el.style.position = 'relative';

            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = tooltipText;
            tooltip.style.cssText =
                'position: absolute; bottom: calc(100% + 8px); left: 50%; ' +
                'transform: translateX(-50%) translateY(5px); padding: 0.5rem 0.85rem; ' +
                'background: var(--bg-tertiary); border: 1px solid var(--border-glow); ' +
                'border-radius: 4px; color: var(--text-primary); font-size: 0.8rem; ' +
                'white-space: nowrap; opacity: 0; pointer-events: none; ' +
                'transition: all 0.2s ease; z-index: 1000; font-family: var(--font-mono);';
            el.appendChild(tooltip);

            el.addEventListener('mouseenter', function() {
                tooltip.style.opacity = '1';
                tooltip.style.transform = 'translateX(-50%) translateY(0)';
            });

            el.addEventListener('mouseleave', function() {
                tooltip.style.opacity = '0';
                tooltip.style.transform = 'translateX(-50%) translateY(5px)';
            });
        });
    }

    /* ============================================================
       INIT ALL ANIMATIONS
       ============================================================ */
    function init() {
        // Wait for DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        initParallax();
        initTypewriter();
        initCounters();
        initTilt();
        initMagnetic();
        initScrollProgress();
        initReadingProgress();
        initStaggeredAnimations();
        initGlowEffect();
        initAutoHideNav();
        initKeyboardNav();
        initCopyButtons();
        initTooltips();

        // Optional custom cursor (disabled by default)
        // initCustomCursor();

        console.info('[Chabatrading] Animation systems online.');
    }

    init();

})();