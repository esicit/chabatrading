/* ============================================================
   CHABATRADING.COM - PARTICLES ANIMATION
   Canvas-based particle network effect
   ============================================================ */

(function() {
    'use strict';

    /* ============================================================
       HERO PARTICLES NETWORK
       ============================================================ */
    const particlesCanvas = document.getElementById('particles-canvas');
    if (particlesCanvas && particlesCanvas.getContext) {
        const ctx = particlesCanvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 150 };
        let animationId = null;
        const particleCount = window.innerWidth < 768 ? 40 : 80;
        const connectionDistance = window.innerWidth < 768 ? 100 : 160;

        function resize() {
            particlesCanvas.width = particlesCanvas.offsetWidth;
            particlesCanvas.height = particlesCanvas.offsetHeight;
        }

        class Particle {
            constructor() {
                this.x = Math.random() * particlesCanvas.width;
                this.y = Math.random() * particlesCanvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.opacity = Math.random() * 0.5 + 0.2;
                this.color = this.getRandomColor();
            }

            getRandomColor() {
                const colors = [
                    'rgba(0, 240, 255,',     // cyan
                    'rgba(0, 102, 255,',    // blue
                    'rgba(168, 85, 247,',   // purple
                    'rgba(0, 255, 136,',    // green
                    'rgba(255, 0, 170,'     // magenta
                ];
                return colors[Math.floor(Math.random() * colors.length)];
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > particlesCanvas.width) this.x = 0;
                else if (this.x < 0) this.x = particlesCanvas.width;

                if (this.y > particlesCanvas.height) this.y = 0;
                else if (this.y < 0) this.y = particlesCanvas.height;

                // Mouse interaction
                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < mouse.radius) {
                        const force = (mouse.radius - distance) / mouse.radius;
                        this.x -= dx * force * 0.02;
                        this.y -= dy * force * 0.02;
                    }
                }
            }

            draw() {
                ctx.fillStyle = this.color + this.opacity + ')';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                // Glow effect
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color + '0.8)';
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }

        function connectParticles() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectionDistance) {
                        const opacity = 1 - (distance / connectionDistance);
                        ctx.strokeStyle = 'rgba(0, 240, 255, ' + (opacity * 0.3) + ')';
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }

            connectParticles();
            animationId = requestAnimationFrame(animate);
        }

        function handleResize() {
            if (animationId) cancelAnimationFrame(animationId);
            resize();
            initParticles();
            animate();
        }

        function handleMouseMove(e) {
            const rect = particlesCanvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        }

        function handleMouseLeave() {
            mouse.x = null;
            mouse.y = null;
        }

        // Use ResizeObserver for better performance
        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(handleResize);
            ro.observe(particlesCanvas);
        } else {
            window.addEventListener('resize', handleResize);
        }

        particlesCanvas.addEventListener('mousemove', handleMouseMove);
        particlesCanvas.addEventListener('mouseleave', handleMouseLeave);

        // Respect prefers-reduced-motion
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            // Don't animate - render once
            resize();
            initParticles();
            for (let i = 0; i < particles.length; i++) {
                particles[i].draw();
            }
            connectParticles();
        } else {
            resize();
            initParticles();
            animate();
        }
    }

    /* ============================================================
       MATRIX RAIN BACKGROUND
       ============================================================ */
    const matrixCanvas = document.getElementById('matrix-canvas');
    if (matrixCanvas && matrixCanvas.getContext) {
        const ctx = matrixCanvas.getContext('2d');
        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        let matrixDrops = [];
        const fontSize = 14;
        let matrixColumns = 0;

        function initMatrix() {
            matrixCanvas.width = window.innerWidth;
            matrixCanvas.height = window.innerHeight;
            matrixColumns = Math.floor(matrixCanvas.width / fontSize);
            matrixDrops = [];
            for (let i = 0; i < matrixColumns; i++) {
                matrixDrops[i] = Math.random() * matrixCanvas.height;
            }
        }

        function drawMatrix() {
            ctx.fillStyle = 'rgba(5, 8, 16, 0.05)';
            ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

            ctx.fillStyle = '#00f0ff';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < matrixDrops.length; i++) {
                const text = chars.charAt(Math.floor(Math.random() * chars.length));
                ctx.fillText(text, i * fontSize, matrixDrops[i]);

                if (matrixDrops[i] > matrixCanvas.height && Math.random() > 0.975) {
                    matrixDrops[i] = 0;
                }
                matrixDrops[i] += fontSize;
            }
        }

        let matrixAnimationId = null;

        function matrixLoop() {
            drawMatrix();
            matrixAnimationId = requestAnimationFrame(matrixLoop);
        }

        function startMatrix() {
            initMatrix();
            matrixLoop();
        }

        function stopMatrix() {
            if (matrixAnimationId) cancelAnimationFrame(matrixAnimationId);
            ctx.clearRect(0, 0, matrixCanvas.width, matrixCanvas.height);
        }

        // Throttled resize
        let resizeTimeout;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(function() {
                stopMatrix();
                startMatrix();
            }, 250);
        });

        // Check if user prefers reduced motion
        if (!window.matchMedia ||
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            startMatrix();
        }
    }

    /* ============================================================
       GLITCH TEXT EFFECT
       ============================================================ */
    const glitchElements = document.querySelectorAll('.glitch-text');
    glitchElements.forEach(function(element) {
        const originalText = element.textContent;
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=';
        let iterations = 0;

        element.addEventListener('mouseenter', function() {
            const interval = setInterval(function() {
                element.textContent = originalText
                    .split('')
                    .map(function(char, index) {
                        if (index < iterations) {
                            return originalText[index];
                        }
                        return chars.charAt(Math.floor(Math.random() * chars.length));
                    })
                    .join('');

                iterations += 1 / 3;

                if (iterations >= originalText.length) {
                    clearInterval(interval);
                    element.textContent = originalText;
                }
            }, 30);
        });
    });

    /* ============================================================
       CURSOR TRAIL EFFECT (Desktop only)
       ============================================================ */
    if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const cursorTrail = [];
        const trailLength = 20;

        document.addEventListener('mousemove', function(e) {
            cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });

            // Clean old trail points
            while (cursorTrail.length > trailLength) {
                cursorTrail.shift();
            }
        });

        // Optional: render custom cursor effect
        // Skipped by default to maintain performance
    }

    /* ============================================================
       SCROLL-TRIGGERED BACKGROUND ANIMATION
       ============================================================ */
    const sections = document.querySelectorAll('section[data-bg-animate]');
    if (sections.length > 0) {
        const bgObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('bg-active');
                }
            });
        }, { threshold: 0.2 });

        sections.forEach(function(section) {
            bgObserver.observe(section);
        });
    }

})();