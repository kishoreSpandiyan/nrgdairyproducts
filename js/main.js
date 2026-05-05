/* ═══════════════════════════════════════════
   NRG DAIRY PRODUCTS — Main JavaScript
   Lightweight vanilla JS for interactions
   ═══════════════════════════════════════════ */

(function () {
    'use strict';

    // ── DOM Elements ──
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const reveals = document.querySelectorAll('.reveal');

    // ── Create mobile nav overlay ──
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    // ═══════════════════════════════════════════
    // 0. NAVBAR OFFSET — Push body below fixed nav
    // ═══════════════════════════════════════════
    function setNavbarOffset() {
        document.body.style.paddingTop = '76px';
    }
    // Run immediately and on every resize
    setNavbarOffset();
    window.addEventListener('resize', setNavbarOffset, { passive: true });

    // ═══════════════════════════════════════════
    // 1. NAVBAR — Glassmorphism on scroll
    // ═══════════════════════════════════════════
    let lastScroll = 0;

    function handleNavScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = scrollY;
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll(); // Run on load

    // ═══════════════════════════════════════════
    // 2. HAMBURGER MENU — Mobile toggle
    // ═══════════════════════════════════════════
    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('open');
        overlay.classList.toggle('show');
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    }

    function closeMobileMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', toggleMobileMenu);
    overlay.addEventListener('click', closeMobileMenu);

    // ═══════════════════════════════════════════
    // 3. SMOOTH SCROLL — Nav link click
    // ═══════════════════════════════════════════
    navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // If it's a real page link (not an anchor), let browser navigate normally
            if (!href.startsWith('#')) {
                closeMobileMenu();
                return; // allow default navigation
            }

            e.preventDefault();
            const targetEl = document.querySelector(href);

            if (targetEl) {
                const offset = navbar.offsetHeight + 10;
                const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }

            // Update active state
            navLinks.forEach(function (l) { l.classList.remove('active'); });
            this.classList.add('active');

            // Close mobile menu
            closeMobileMenu();
        });
    });

    // ═══════════════════════════════════════════
    // 4. ACTIVE NAV LINK — Highlight on scroll
    // ═══════════════════════════════════════════
    const sections = document.querySelectorAll('section[id]');

    function highlightNavOnScroll() {
        const scrollY = window.scrollY + 200;

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

    // ═══════════════════════════════════════════
    // 5. SCROLL REVEAL — IntersectionObserver
    // ═══════════════════════════════════════════
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target); // Animate once
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        // Fallback: show everything immediately
        reveals.forEach(function (el) {
            el.classList.add('active');
        });
    }

    // ═══════════════════════════════════════════
    // 6. CONTACT FORM — Validate & feedback
    // ═══════════════════════════════════════════
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Basic validation
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !phone || !message) {
                return;
            }

            // Show success
            formSuccess.classList.add('show');

            // Reset form
            contactForm.reset();

            // Hide success after 5s
            setTimeout(function () {
                formSuccess.classList.remove('show');
            }, 5000);
        });
    }

    // ═══════════════════════════════════════════
    // 7. HOME FEEDBACK CAROUSEL — Auto-generated + auto-scroll
    // ═══════════════════════════════════════════
    var homeFeedbackTrack = document.getElementById('homeFeedbackTrack');

    if (homeFeedbackTrack) {
        var customerFeedbacks = [
            {
                text: 'Milk arrives fresh every morning. My kids now ask only for NRG milk.',
                name: 'Lavanya R.',
                location: 'Sengunthapuram, Karur'
            },
            {
                text: 'Their curd is thick and creamy. Perfect for daily lunch and dinner.',
                name: 'Prakash M.',
                location: 'Vengamedu, Karur'
            },
            {
                text: 'Pure ghee quality is excellent and aroma feels truly homemade.',
                name: 'Meena K.',
                location: 'Thanthonimalai, Karur'
            },
            {
                text: 'Paneer is soft and fresh every time. Great for curries and snacks.',
                name: 'Harish S.',
                location: 'Pasupathipalayam, Karur'
            },
            {
                text: 'Very hygienic packaging and on-time service. Highly recommended dairy brand.',
                name: 'Deepa V.',
                location: 'Gandhigramam, Karur'
            },
            {
                text: 'Flavored milk is my daughter\'s favorite. Tastes natural and not too sweet.',
                name: 'Nithya B.',
                location: 'Vadivel Nagar, Karur'
            }
        ];

        function buildFeedbackCard(feedback) {
            return '<article class="home-feedback-card">'
                + '<div class="home-feedback-stars" aria-hidden="true">★★★★★</div>'
                + '<p class="home-feedback-text">"' + feedback.text + '"</p>'
                + '<p class="home-feedback-author">' + feedback.name
                + '<span class="home-feedback-location">' + feedback.location + '</span></p>'
                + '</article>';
        }

        // Duplicate one full set to make looping seamless.
        var feedbackMarkup = customerFeedbacks.map(buildFeedbackCard).join('');
        homeFeedbackTrack.innerHTML = feedbackMarkup + feedbackMarkup;

        // Adjust speed based on total cards for consistent visual pace.
        homeFeedbackTrack.style.animationDuration = (customerFeedbacks.length * 4.5) + 's';
    }

    // ═══════════════════════════════════════════
    // 8. HERO SLIDER — Auto-slide with arrows + dots
    // ═══════════════════════════════════════════
    var sliderSlides = document.querySelectorAll('.hero-slide');
    var sliderDotBtns = document.querySelectorAll('.slider-dot');
    var sliderPrev = document.getElementById('sliderPrev');
    var sliderNext = document.getElementById('sliderNext');
    var currentSlide = 0;
    var slideInterval;
    var SLIDE_DELAY = 5000; // 5 seconds between slides

    function goToSlide(index) {
        // Remove active from current
        sliderSlides[currentSlide].classList.remove('active');
        sliderDotBtns[currentSlide].classList.remove('active');

        // Wrap around
        currentSlide = (index + sliderSlides.length) % sliderSlides.length;

        // Activate new
        sliderSlides[currentSlide].classList.add('active');
        sliderDotBtns[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function startAutoplay() {
        stopAutoplay();
        slideInterval = setInterval(nextSlide, SLIDE_DELAY);
    }

    function stopAutoplay() {
        if (slideInterval) clearInterval(slideInterval);
    }

    if (sliderSlides.length > 0) {
        // Arrow clicks
        if (sliderNext) {
            sliderNext.addEventListener('click', function () {
                nextSlide();
                startAutoplay(); // restart timer on manual nav
            });
        }
        if (sliderPrev) {
            sliderPrev.addEventListener('click', function () {
                prevSlide();
                startAutoplay();
            });
        }

        // Dot clicks
        sliderDotBtns.forEach(function (dot) {
            dot.addEventListener('click', function () {
                var idx = parseInt(this.getAttribute('data-index'), 10);
                goToSlide(idx);
                startAutoplay();
            });
        });

        // Pause on hover over the hero section
        var heroSection = document.getElementById('home');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', stopAutoplay);
            heroSection.addEventListener('mouseleave', startAutoplay);
        }

        // Keyboard navigation (left/right arrow keys when hero is visible)
        document.addEventListener('keydown', function (e) {
            if (window.scrollY < window.innerHeight) {
                if (e.key === 'ArrowLeft') { prevSlide(); startAutoplay(); }
                if (e.key === 'ArrowRight') { nextSlide(); startAutoplay(); }
            }
        });

        // Start
        startAutoplay();
    }

    // ═══════════════════════════════════════════
    // 9. STORY VIDEO CONTROLS — Custom play/pause and mute
    // ═══════════════════════════════════════════
    var storyVideoCard = document.querySelector('.story-video-card');

    if (storyVideoCard) {
        var storyVideo = storyVideoCard.querySelector('.story-portrait-video');
        var storyPlayBtn = storyVideoCard.querySelector('.js-story-play');
        var storyMuteBtn = storyVideoCard.querySelector('.js-story-mute');

        if (storyVideo && storyPlayBtn && storyMuteBtn) {
            function updateStoryVideoButtons() {
                var isPaused = storyVideo.paused;
                var isMuted = storyVideo.muted;

                storyPlayBtn.classList.toggle('is-paused', isPaused);
                storyMuteBtn.classList.toggle('is-muted', isMuted);

                storyPlayBtn.setAttribute('aria-label', isPaused ? 'Play video' : 'Pause video');
                storyPlayBtn.setAttribute('title', isPaused ? 'Play' : 'Pause');
                storyMuteBtn.setAttribute('aria-label', isMuted ? 'Unmute video' : 'Mute video');
                storyMuteBtn.setAttribute('title', isMuted ? 'Unmute' : 'Mute');
            }

            storyPlayBtn.addEventListener('click', function () {
                if (storyVideo.paused) {
                    storyVideo.play();
                } else {
                    storyVideo.pause();
                }
                updateStoryVideoButtons();
            });

            storyMuteBtn.addEventListener('click', function () {
                storyVideo.muted = !storyVideo.muted;
                updateStoryVideoButtons();
            });

            storyVideo.addEventListener('play', updateStoryVideoButtons);
            storyVideo.addEventListener('pause', updateStoryVideoButtons);
            storyVideo.addEventListener('volumechange', updateStoryVideoButtons);

            updateStoryVideoButtons();
        }
    }

})();
