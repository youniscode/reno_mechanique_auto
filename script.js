(function () {
    'use strict';

    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    function onScroll() {
        const y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 100);
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            const expanded = this.getAttribute('aria-expanded') === 'true' ? false : true;
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            this.setAttribute('aria-expanded', expanded);
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;

            const navH = navbar ? navbar.offsetHeight : 70;
            const targetPos = target.getBoundingClientRect().top + window.scrollY - navH;

            window.scrollTo({
                top: targetPos,
                behavior: 'smooth'
            });

            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    });

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal').forEach(function (el) {
        revealObserver.observe(el);
    });

    function animateCounters() {
        const counters = document.querySelectorAll('.why-stats-number');
        if (!counters.length) return;

        const counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-count'), 10);
                    if (isNaN(target)) return;

                    let current = 0;
                    const duration = 1500;
                    const step = Math.max(1, Math.floor(target / 60));
                    const startTime = performance.now();

                    function update(now) {
                        const elapsed = now - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        current = Math.floor(progress * target);
                        el.textContent = current + (el.dataset.count === '24' ? 'h' : el.dataset.count === '100' ? '%' : '+');
                        if (progress < 1) {
                            requestAnimationFrame(update);
                        } else {
                            el.textContent = el.dataset.count + (el.dataset.count === '24' ? 'h' : el.dataset.count === '100' ? '%' : '+');
                        }
                    }

                    requestAnimationFrame(update);
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(function (el) {
            counterObserver.observe(el);
        });
    }

    animateCounters();

    document.querySelectorAll('.marque-chip').forEach(function (chip) {
        chip.addEventListener('mouseenter', function () {
            const track = this.closest('.marques-track');
            if (track) {
                track.style.animationPlayState = 'paused';
            }
        });
        chip.addEventListener('mouseleave', function () {
            const track = this.closest('.marques-track');
            if (track) {
                track.style.animationPlayState = 'running';
            }
        });
    });

    document.addEventListener('click', function (e) {
        if (navLinks && navLinks.classList.contains('active')) {
            if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        }
    });

    console.log('%c Reno Mécanique Auto %c Pièces Auto Toulon ', 'background:#ff6b00;color:#000;font-size:1.2rem;font-weight:bold;padding:8px 12px;border-radius:4px 0 0 4px;', 'background:#111;color:#fff;font-size:1.2rem;padding:8px 12px;border-radius:0 4px 4px 0;');

})();
