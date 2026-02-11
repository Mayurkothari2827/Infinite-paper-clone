/* ============================================
   NFINITE PAPER — Full Clone JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initHeader();
    initHero();
    initSpecAccordions();
    initFAQAccordions();
    initScrollReveal();
    initParticleCanvas();
    initDottedPaths();
    initMobileMenu();
    initActiveNav();
});

/* --- Smooth Scroll with Lenis-like behavior --- */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 72;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                document.getElementById('nav').classList.remove('open');
                document.getElementById('mobileMenuBtn').classList.remove('open');
            }
        });
    });
}

/* --- Header Scroll Effect --- */
function initHeader() {
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = scrollY;
    }, { passive: true });
}

/* --- Hero Image Load Zoom --- */
function initHero() {
    const heroImg = document.querySelector('.hero-bg-img');
    if (heroImg) {
        if (heroImg.complete) {
            heroImg.classList.add('loaded');
        } else {
            heroImg.addEventListener('load', () => {
                heroImg.classList.add('loaded');
            });
        }
    }

    // Parallax on scroll
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const hero = document.querySelector('.hero');
        if (hero && scrollY < window.innerHeight) {
            const img = hero.querySelector('.hero-bg-img');
            if (img) {
                img.style.transform = `scale(${1 + scrollY * 0.0003}) translateY(${scrollY * 0.3}px)`;
            }
            const content = hero.querySelector('.hero-content');
            if (content) {
                content.style.transform = `translateY(${scrollY * 0.4}px)`;
                content.style.opacity = 1 - scrollY / (window.innerHeight * 0.8);
            }
        }
    }, { passive: true });
}

/* --- Specification Accordions --- */
function initSpecAccordions() {
    document.querySelectorAll('.spec-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const wasOpen = item.classList.contains('spec-open');

            // Close all
            document.querySelectorAll('.spec-item').forEach(i => {
                i.classList.remove('spec-open');
            });

            // Toggle current
            if (!wasOpen) {
                item.classList.add('spec-open');
            }
        });
    });
}

/* --- FAQ Accordions --- */
function initFAQAccordions() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const wasOpen = item.classList.contains('open');

            // Close all
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('open');
            });

            // Toggle current
            if (!wasOpen) {
                item.classList.add('open');
            }
        });
    });
}

/* --- Scroll Reveal (IntersectionObserver) --- */
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

/* --- Particle Canvas (Technology Section — Scroll-Driven Morphing) --- */
function initParticleCanvas() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const section = document.getElementById('technology');
    const stages = document.querySelectorAll('.tech-stage');
    const progressFill = document.getElementById('techProgressFill');
    let animationId = null;
    let scrollProgress = 0;
    let isVisible = false;

    const PARTICLE_COUNT = 4000;
    const particles = [];

    function resize() {
        const sticky = canvas.parentElement;
        canvas.width = sticky.offsetWidth * (window.devicePixelRatio > 1 ? 1.5 : 1);
        canvas.height = sticky.offsetHeight * (window.devicePixelRatio > 1 ? 1.5 : 1);
        canvas.style.width = sticky.offsetWidth + 'px';
        canvas.style.height = sticky.offsetHeight + 'px';
        generateTargets();
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    // Simple noise-like function
    function noise(x, y, seed) {
        const n = Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453;
        return n - Math.floor(n);
    }

    // Generate target positions for each stage
    function generateTargets() {
        const W = canvas.width;
        const H = canvas.height;
        const cx = W / 2;
        const cy = H / 2;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            if (!particles[i]) {
                particles[i] = {
                    x: cx, y: cy,
                    targets: [{}, {}, {}, {}],
                    color: { r: 255, g: 255, b: 255 },
                    targetColor: [
                        { r: 255, g: 255, b: 255 },
                        { r: 255, g: 255, b: 255 },
                        { r: 255, g: 255, b: 255 },
                        { r: 255, g: 255, b: 255 }
                    ],
                    alpha: 0.6,
                    size: Math.random() * 1.8 + 0.4,
                    noiseOffset: Math.random() * 1000,
                    jitterX: 0,
                    jitterY: 0
                };
            }
            const p = particles[i];
            const rand = Math.random;

            // --- Stage 0: Dense rectangular paper cloud ---
            const paperW = W * 0.35;
            const paperH = H * 0.65;
            p.targets[0] = {
                x: cx + (rand() - 0.5) * paperW,
                y: cy + (rand() - 0.5) * paperH
            };
            p.targetColor[0] = { r: 255, g: 255, b: 255 };

            // --- Stage 1: 3D perspective layer sheet ---
            // Simulate a rotated plane in perspective
            const layerIndex = Math.floor(rand() * 3); // 0=top coating, 1=paper, 2=bottom coating
            const u = (rand() - 0.5) * 2; // -1 to 1 across width
            const v = (rand() - 0.5) * 2; // -1 to 1 across height

            // Apply simple 3D rotation (tilt) and perspective
            const tiltX = 0.4; // rotation around X axis
            const tiltY = -0.3; // rotation around Y axis
            const depth = 600;
            const layerSpacing = 25;
            const layerOffset = (layerIndex - 1) * layerSpacing;

            // 3D point on a plane
            let px3d = u * W * 0.28;
            let py3d = v * H * 0.25 + layerOffset;
            let pz3d = 0;

            // Rotate around Y
            const cosY = Math.cos(tiltY), sinY = Math.sin(tiltY);
            const rx = px3d * cosY - pz3d * sinY;
            const rz = px3d * sinY + pz3d * cosY;
            px3d = rx;
            pz3d = rz;

            // Rotate around X
            const cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);
            const ry = py3d * cosX - pz3d * sinX;
            const rz2 = py3d * sinX + pz3d * cosX;
            py3d = ry;
            pz3d = rz2;

            // Perspective projection
            const scale = depth / (depth + pz3d);
            p.targets[1] = {
                x: cx + px3d * scale + W * 0.08,
                y: cy + py3d * scale - H * 0.05
            };
            if (layerIndex === 0) {
                p.targetColor[1] = { r: 108, g: 180, b: 238 }; // blue coating
            } else if (layerIndex === 1) {
                p.targetColor[1] = { r: 220, g: 220, b: 220 }; // white paper
            } else {
                p.targetColor[1] = { r: 108, g: 180, b: 238 }; // blue coating
            }

            // --- Stage 2: Horizontal wavy stripes ---
            const stripeCount = 20;
            const stripeIndex = Math.floor(rand() * stripeCount);
            const stripeY = (stripeIndex / stripeCount) * H * 0.8 + H * 0.1;
            const stripeX = rand() * W;
            // Add wave displacement
            const wave = Math.sin(stripeX / W * Math.PI * 4 + stripeIndex) * 8;
            p.targets[2] = {
                x: stripeX,
                y: stripeY + wave
            };
            p.targetColor[2] = { r: 200, g: 210, b: 220 };

            // --- Stage 3: Two gas swirls ---
            const isBlue = i < PARTICLE_COUNT / 2;
            const gasAngle = rand() * Math.PI * 2;
            const gasRadius = rand() * W * 0.2;
            if (isBlue) {
                // Blue gas — upper right area
                p.targets[3] = {
                    x: cx + W * 0.12 + Math.cos(gasAngle) * gasRadius * 0.8,
                    y: cy - H * 0.08 + Math.sin(gasAngle) * gasRadius * 0.6
                };
                p.targetColor[3] = {
                    r: 80 + Math.floor(rand() * 60),
                    g: 160 + Math.floor(rand() * 60),
                    b: 220 + Math.floor(rand() * 35)
                };
            } else {
                // Green gas — lower left area
                p.targets[3] = {
                    x: cx - W * 0.05 + Math.cos(gasAngle) * gasRadius * 0.7,
                    y: cy + H * 0.1 + Math.sin(gasAngle) * gasRadius * 0.7
                };
                p.targetColor[3] = {
                    r: 80 + Math.floor(rand() * 60),
                    g: 200 + Math.floor(rand() * 55),
                    b: 100 + Math.floor(rand() * 60)
                };
            }
        }
    }

    // Determine active stage and local progress within that stage
    function getStageInfo(progress) {
        const stageCount = 4;
        const stageSize = 1 / stageCount; // 0.25 each
        const currentStage = Math.min(Math.floor(progress / stageSize), stageCount - 1);
        const localProgress = (progress - currentStage * stageSize) / stageSize;
        return { currentStage, localProgress: Math.min(Math.max(localProgress, 0), 1) };
    }

    function updateStageVisibility(stageIndex) {
        stages.forEach((stage, i) => {
            if (i === stageIndex) {
                stage.classList.add('active');
            } else {
                stage.classList.remove('active');
            }
        });
    }

    let time = 0;

    function animate() {
        time += 0.016;
        const W = canvas.width;
        const H = canvas.height;

        ctx.clearRect(0, 0, W, H);

        const { currentStage, localProgress } = getStageInfo(scrollProgress);

        // Determine interpolation: morph between current and next stage
        const fromStage = currentStage;
        const toStage = Math.min(currentStage + 1, 3);
        // Use an eased local progress for smoother transitions
        const ease = localProgress < 0.5
            ? 2 * localProgress * localProgress
            : 1 - Math.pow(-2 * localProgress + 2, 2) / 2;

        // Decide morph factor: first 60% of each stage = hold, last 40% = morph to next
        let morphT = 0;
        if (localProgress > 0.6 && currentStage < 3) {
            morphT = (localProgress - 0.6) / 0.4; // 0 to 1 during transition
            morphT = morphT * morphT * (3 - 2 * morphT); // smoothstep
        }

        // Update stage text visibility
        if (morphT > 0.5 && currentStage < 3) {
            updateStageVisibility(toStage);
        } else {
            updateStageVisibility(fromStage);
        }

        // Update progress bar
        if (progressFill) {
            progressFill.style.width = (scrollProgress * 100) + '%';
        }

        // Draw particles
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            if (!p.targets[0]) continue;

            // Compute target position (interpolate between stages)
            const from = p.targets[fromStage];
            const to = p.targets[toStage];
            const targetX = lerp(from.x, to.x, morphT);
            const targetY = lerp(from.y, to.y, morphT);

            // Compute target color
            const fromC = p.targetColor[fromStage];
            const toC = p.targetColor[toStage];
            const tr = lerp(fromC.r, toC.r, morphT);
            const tg = lerp(fromC.g, toC.g, morphT);
            const tb = lerp(fromC.b, toC.b, morphT);

            // Smooth movement towards target (lerp current position)
            p.x = lerp(p.x, targetX, 0.08);
            p.y = lerp(p.y, targetY, 0.08);
            p.color.r = lerp(p.color.r, tr, 0.08);
            p.color.g = lerp(p.color.g, tg, 0.08);
            p.color.b = lerp(p.color.b, tb, 0.08);

            // Add jitter/brownian motion to feel alive
            const jitterAmt = 1.5;
            p.jitterX += (Math.random() - 0.5) * jitterAmt;
            p.jitterY += (Math.random() - 0.5) * jitterAmt;
            p.jitterX *= 0.9; // damping
            p.jitterY *= 0.9;

            const drawX = p.x + p.jitterX;
            const drawY = p.y + p.jitterY;

            // Determine alpha — particles near edges slightly fade
            let alpha = 0.65;
            if (drawX < 20 || drawX > W - 20 || drawY < 20 || drawY > H - 20) {
                alpha *= 0.3;
            }

            // Draw particle
            ctx.beginPath();
            ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${Math.round(p.color.r)}, ${Math.round(p.color.g)}, ${Math.round(p.color.b)}, ${alpha})`;
            ctx.fill();
        }

        // Draw wireframe lines in Stage 1
        if (currentStage === 1 || (currentStage === 0 && morphT > 0.3)) {
            const lineAlpha = currentStage === 1 ? 0.12 : morphT * 0.08;
            drawWireframeLines(lineAlpha);
        }

        if (isVisible) {
            animationId = requestAnimationFrame(animate);
        }
    }

    function drawWireframeLines(alpha) {
        const W = canvas.width;
        const H = canvas.height;
        const cx = W / 2;
        const cy = H / 2;

        ctx.strokeStyle = `rgba(108, 180, 238, ${alpha})`;
        ctx.lineWidth = 0.5;

        // Draw perspective grid lines
        const tiltX = 0.4, tiltY = -0.3, depth = 600;
        const gridLines = 8;

        for (let g = 0; g <= gridLines; g++) {
            const u = (g / gridLines) * 2 - 1;
            ctx.beginPath();
            for (let step = 0; step <= 20; step++) {
                const v = (step / 20) * 2 - 1;
                let px3d = u * W * 0.28;
                let py3d = v * H * 0.25;
                let pz3d = 0;

                const cosY = Math.cos(tiltY), sinY = Math.sin(tiltY);
                const rx = px3d * cosY - pz3d * sinY;
                const rz = px3d * sinY + pz3d * cosY;
                px3d = rx; pz3d = rz;

                const cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);
                const ry = py3d * cosX - pz3d * sinX;
                const rz2 = py3d * sinX + pz3d * cosX;
                py3d = ry; pz3d = rz2;

                const scale = depth / (depth + pz3d);
                const sx = cx + px3d * scale + W * 0.08;
                const sy = cy + py3d * scale - H * 0.05;

                if (step === 0) ctx.moveTo(sx, sy);
                else ctx.lineTo(sx, sy);
            }
            ctx.stroke();
        }

        // Horizontal lines
        for (let g = 0; g <= gridLines; g++) {
            const v = (g / gridLines) * 2 - 1;
            ctx.beginPath();
            for (let step = 0; step <= 20; step++) {
                const u = (step / 20) * 2 - 1;
                let px3d = u * W * 0.28;
                let py3d = v * H * 0.25;
                let pz3d = 0;

                const cosY = Math.cos(tiltY), sinY = Math.sin(tiltY);
                const rx = px3d * cosY - pz3d * sinY;
                const rz = px3d * sinY + pz3d * cosY;
                px3d = rx; pz3d = rz;

                const cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);
                const ry = py3d * cosX - pz3d * sinX;
                const rz2 = py3d * sinX + pz3d * cosX;
                py3d = ry; pz3d = rz2;

                const scale = depth / (depth + pz3d);
                const sx = cx + px3d * scale + W * 0.08;
                const sy = cy + py3d * scale - H * 0.05;

                if (step === 0) ctx.moveTo(sx, sy);
                else ctx.lineTo(sx, sy);
            }
            ctx.stroke();
        }
    }

    // Track scroll progress within technology section
    function onScroll() {
        const rect = section.getBoundingClientRect();
        const sectionHeight = section.offsetHeight;
        const viewportHeight = window.innerHeight;
        const scrollRange = sectionHeight - viewportHeight;

        if (scrollRange > 0) {
            scrollProgress = Math.max(0, Math.min(1, -rect.top / scrollRange));
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Only animate when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                isVisible = true;
                if (!animationId) {
                    animate();
                }
            } else {
                isVisible = false;
                if (animationId) {
                    cancelAnimationFrame(animationId);
                    animationId = null;
                }
            }
        });
    }, { threshold: 0 });

    resize();
    observer.observe(section);

    window.addEventListener('resize', () => {
        resize();
    });

    // Initialize particles at their stage 0 positions
    for (let i = 0; i < particles.length; i++) {
        if (particles[i] && particles[i].targets[0]) {
            particles[i].x = particles[i].targets[0].x;
            particles[i].y = particles[i].targets[0].y;
        }
    }
}

/* --- Dotted Path Animation (Impact Section) --- */
function initDottedPaths() {
    const paths = document.querySelectorAll('.dotted-path');

    if (paths.length === 0) return;

    // Calculate and set stroke-dasharray and dashoffset for animation
    paths.forEach(path => {
        const length = path.getTotalLength ? path.getTotalLength() : 2000;
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
        path.style.transition = 'stroke-dashoffset 2s ease-in-out';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                paths.forEach((path, i) => {
                    setTimeout(() => {
                        path.style.strokeDashoffset = '0';
                    }, i * 300);
                });
            }
        });
    }, { threshold: 0.2 });

    const impactSection = document.getElementById('impact');
    if (impactSection) {
        observer.observe(impactSection);
    }
}

/* --- Mobile Menu Toggle --- */
function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('nav');

    if (btn && nav) {
        btn.addEventListener('click', () => {
            btn.classList.toggle('open');
            nav.classList.toggle('open');
        });
    }
}

/* --- Active Nav Link on Scroll --- */
function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { passive: true });
}
