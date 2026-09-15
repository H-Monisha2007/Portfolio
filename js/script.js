/* ============================================================
   MONISHA H — AI Portfolio | Main Script
   Handles: Loader, Navigation, Typing Effect, Scroll Reveal,
   Counters, Form Validation, Back-to-Top, and more.
   ============================================================ */

(function () {
    'use strict';

    // ==================== LOADER ====================
    const loader = document.getElementById('loader');
    const loaderProgress = document.getElementById('loader-progress');
    const loaderPercent = document.getElementById('loader-percent');

    let progress = 0;
    const loaderInterval = setInterval(() => {
        progress += Math.random() * 12 + 3;
        if (progress > 100) progress = 100;

        if (loaderProgress) loaderProgress.style.width = progress + '%';
        if (loaderPercent) loaderPercent.textContent = Math.floor(progress) + '%';

        if (progress >= 100) {
            clearInterval(loaderInterval);
            setTimeout(() => {
                if (loader) {
                    loader.classList.add('loaded');
                    document.body.classList.remove('loading');
                }
            }, 300);
        }
    }, 80);

    document.body.classList.add('loading');

    // ==================== NAVBAR SCROLL ====================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    function handleNavScroll() {
        const scrollY = window.scrollY;

        // Sticky background
        if (navbar) {
            navbar.classList.toggle('scrolled', scrollY > 50);
        }

        // Active link highlight
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // ==================== MOBILE NAV ====================
    const hamburger = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    let overlay = null;

    function createOverlay() {
        overlay = document.createElement('div');
        overlay.classList.add('nav-overlay');
        document.body.appendChild(overlay);
        overlay.addEventListener('click', closeMenu);
    }

    function openMenu() {
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        navMenu.classList.add('open');
        if (overlay) overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (hamburger && navMenu) {
        createOverlay();
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('open');
            isOpen ? closeMenu() : openMenu();
        });

        // Close on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    // ==================== SCROLL PROGRESS ====================
    const scrollProgressBar = document.getElementById('scroll-progress');

    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        if (scrollProgressBar) {
            scrollProgressBar.style.width = scrollPercent + '%';
        }
    }

    window.addEventListener('scroll', updateScrollProgress, { passive: true });

    // ==================== TYPING EFFECT ====================
    const typingElement = document.getElementById('typing-text');
    const titles = [
        'Large Language Models (LLMs)',
        'Retrieval-Augmented Generation (RAG)',
        'AI Agents',
        'Machine Learning',
        'FastAPI'
    ];

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 80;

    function typeEffect() {
        if (!typingElement) return;

        const currentTitle = titles[titleIndex];

        if (isDeleting) {
            typingElement.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50;
        } else {
            typingElement.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 80;
        }

        if (!isDeleting && charIndex === currentTitle.length) {
            typingDelay = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingDelay = 400; // brief pause before typing next
        }

        setTimeout(typeEffect, typingDelay);
    }

    // Start typing after loader
    setTimeout(typeEffect, 1500);

    // ==================== SCROLL REVEAL ====================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==================== SKILL BADGE ANIMATION ====================
    const skillCategories = document.querySelectorAll('.skill-category');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                skillObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    skillCategories.forEach(cat => skillObserver.observe(cat));

    // ==================== ANIMATED COUNTERS ====================
    const counters = document.querySelectorAll('.counter');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseFloat(counter.getAttribute('data-target'));
                const decimals = parseInt(counter.getAttribute('data-decimals')) || 0;
                animateCounter(counter, target, decimals);
                counterObserver.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });

    function animateCounter(el, target, decimals) {
        let current = 0;
        const duration = 1500;
        const steps = 60;
        const increment = target / steps;
        const stepTime = duration / steps;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            if (decimals > 0) {
                el.textContent = current.toFixed(decimals);
            } else {
                el.textContent = Math.floor(current);
            }
        }, stepTime);
    }

    counters.forEach(counter => counterObserver.observe(counter));

    // ==================== BACK TO TOP ====================
    const backToTop = document.getElementById('back-to-top');

    function handleBackToTop() {
        if (backToTop) {
            backToTop.classList.toggle('visible', window.scrollY > 400);
        }
    }

    window.addEventListener('scroll', handleBackToTop, { passive: true });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==================== SMOOTH SCROLL (Nav links) ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                const offset = 80;
                const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ==================== CONTACT FORM VALIDATION & SUBMISSION ====================
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    const formSubmitError = document.getElementById('form-submit-error');
    const formSubmitErrorText = document.getElementById('form-submit-error-text');

    if (contactForm) {
        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        const subjectInput = document.getElementById('form-subject');
        const messageInput = document.getElementById('form-message');

        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const subjectError = document.getElementById('subject-error');
        const messageError = document.getElementById('message-error');

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Real-time error clearance as user types
        [
            { input: nameInput, error: nameError, validate: val => val.trim().length >= 2 },
            { input: emailInput, error: emailError, validate: val => emailPattern.test(val.trim()) },
            { input: subjectInput, error: subjectError, validate: val => val.trim().length >= 2 },
            { input: messageInput, error: messageError, validate: val => val.trim().length >= 10 }
        ].forEach(field => {
            if (field.input) {
                field.input.addEventListener('input', () => {
                    if (field.validate(field.input.value)) {
                        hideError(field.input, field.error);
                    }
                });
            }
        });

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            let isValid = true;
            let firstInvalidInput = null;

            // Name validation
            if (!nameInput || nameInput.value.trim().length < 2) {
                showError(nameInput, nameError, 'Please enter your full name (at least 2 characters)');
                isValid = false;
                if (!firstInvalidInput) firstInvalidInput = nameInput;
            } else {
                hideError(nameInput, nameError);
            }

            // Email validation
            if (!emailInput || !emailPattern.test(emailInput.value.trim())) {
                showError(emailInput, emailError, 'Please enter a valid email address');
                isValid = false;
                if (!firstInvalidInput) firstInvalidInput = emailInput;
            } else {
                hideError(emailInput, emailError);
            }

            // Subject validation
            if (!subjectInput || subjectInput.value.trim().length < 2) {
                showError(subjectInput, subjectError, 'Please enter a subject (at least 2 characters)');
                isValid = false;
                if (!firstInvalidInput) firstInvalidInput = subjectInput;
            } else {
                hideError(subjectInput, subjectError);
            }

            // Message validation
            if (!messageInput || messageInput.value.trim().length < 10) {
                showError(messageInput, messageError, 'Message must be at least 10 characters long');
                isValid = false;
                if (!firstInvalidInput) firstInvalidInput = messageInput;
            } else {
                hideError(messageInput, messageError);
            }

            if (!isValid) {
                if (firstInvalidInput) firstInvalidInput.focus();
                return;
            }

            // Submit logic
            const submitBtn = document.getElementById('form-submit');
            const defaultBtnHTML = `<span>Send Message</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>`;
            const loadingBtnHTML = `<span>Sending...</span>
                <svg class="spinner-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="12" y1="2" x2="12" y2="6"/>
                    <line x1="12" y1="18" x2="12" y2="22"/>
                    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/>
                    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
                    <line x1="2" y1="12" x2="6" y2="12"/>
                    <line x1="18" y1="12" x2="22" y2="12"/>
                    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/>
                    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
                </svg>`;

            if (formSuccess) formSuccess.classList.remove('visible');
            if (formSubmitError) formSubmitError.classList.remove('visible');

            // Disable button during submission to prevent duplicate requests
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = loadingBtnHTML;
            }

            // Target endpoint: FormSubmit endpoint or fallback
            let actionUrl = contactForm.action;
            if (!actionUrl || actionUrl.includes('YOUR_FORMSPREE_ID')) {
                actionUrl = 'https://formsubmit.co/ajax/hmonisha2007@gmail.com';
            }

            const formDataObj = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                subject: subjectInput.value.trim(),
                _subject: `[Portfolio Contact] ${subjectInput.value.trim()}`,
                message: messageInput.value.trim()
            };

            const fetchOptions = actionUrl.includes('formsubmit.co')
                ? {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formDataObj)
                }
                : {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json'
                    },
                    body: new FormData(contactForm)
                };

            fetch(actionUrl, fetchOptions)
                .then(async (response) => {
                    let data = {};
                    try {
                        data = await response.json();
                    } catch (err) {
                        // ignore JSON parse error
                    }

                    if (response.ok && (data.success !== 'false' && data.success !== false)) {
                        contactForm.reset();
                        if (formSuccess) formSuccess.classList.add('visible');

                        // Hide success message after 7 seconds
                        setTimeout(() => {
                            if (formSuccess) formSuccess.classList.remove('visible');
                        }, 7000);
                    } else {
                        const errMsg = data.message || 'Something went wrong. Please try again or email me directly at hmonisha2007@gmail.com.';
                        if (formSubmitErrorText) formSubmitErrorText.textContent = errMsg;
                        if (formSubmitError) formSubmitError.classList.add('visible');
                    }
                })
                .catch(() => {
                    if (formSubmitErrorText) formSubmitErrorText.textContent = 'Unable to send message due to a network issue. Please check your connection or email hmonisha2007@gmail.com directly.';
                    if (formSubmitError) formSubmitError.classList.add('visible');
                })
                .finally(() => {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = defaultBtnHTML;
                    }
                });
        });
    }

    function showError(inputEl, errorEl, msg) {
        if (inputEl) inputEl.classList.add('is-invalid');
        if (errorEl) {
            errorEl.textContent = msg;
            errorEl.classList.add('visible');
        }
    }

    function hideError(inputEl, errorEl) {
        if (inputEl) inputEl.classList.remove('is-invalid');
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.classList.remove('visible');
        }
    }

    // ==================== KEYBOARD NAVIGATION ====================
    document.addEventListener('keydown', (e) => {
        // Escape closes mobile menu
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
            closeMenu();
        }
    });

    // ==================== LAZY LOAD IMAGES ====================
    const lazyImages = document.querySelectorAll('img[data-src]');
    if (lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ==================== YEAR IN FOOTER ====================
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

})();
