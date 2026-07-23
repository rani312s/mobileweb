/* ==========================================================================
   Nova X1 5G Landing Page - Flagship JS Interactivity (V2 Upgrade)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHero3DParallax();
    initScrollReveal();
    initColorSelector();
    initHzToggle();
    initPerformanceDashboard();
    initFaqAccordion();
    initGalleryModal();
    initNewsletterForm();
});

/* --- 1. Sticky Navigation & Mobile Drawer --- */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        let currentSection = '';
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 130;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('open')) {
                icon.className = 'fas fa-xmark';
            } else {
                icon.className = 'fas fa-bars';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = mobileToggle.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            });
        });
    }
}

/* --- 2. Hero 3D Tilt / Mouse Parallax Effect --- */
function initHero3DParallax() {
    const heroCard = document.getElementById('heroPhoneCard');
    const heroStage = document.getElementById('heroMediaStage');

    if (!heroCard || !heroStage) return;

    heroStage.addEventListener('mousemove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -15; // Max 15 deg tilt
        const rotateY = ((x - centerX) / centerX) * 15;

        heroCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    heroStage.addEventListener('mouseleave', () => {
        heroCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
}

/* --- 3. Scroll Reveal Observer --- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));
}

/* --- 4. Interactive Phone Color Selector --- */
function initColorSelector() {
    const swatchBtns = document.querySelectorAll('.swatch-btn');
    const phoneImg = document.getElementById('variantPhoneImg');
    const colorTitle = document.getElementById('colorVariantTitle');
    const colorGlow = document.getElementById('colorGlowAura');

    const colorData = {
        blue: {
            title: "Electric Blue",
            image: "images/phone_blue.jpg",
            glow: "rgba(59, 130, 246, 0.45)"
        },
        purple: {
            title: "Phantom Purple",
            image: "images/phone_purple.jpg",
            glow: "rgba(139, 92, 246, 0.45)"
        },
        silver: {
            title: "Cyber Silver",
            image: "images/phone_silver.jpg",
            glow: "rgba(226, 232, 240, 0.3)"
        },
        black: {
            title: "Midnight Black",
            image: "images/phone_black.jpg",
            glow: "rgba(30, 41, 59, 0.6)"
        }
    };

    swatchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const colorKey = btn.getAttribute('data-color');
            if (!colorData[colorKey]) return;

            swatchBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            if (phoneImg) {
                phoneImg.style.opacity = '0';
                phoneImg.style.transform = 'scale(0.94)';

                setTimeout(() => {
                    phoneImg.src = colorData[colorKey].image;
                    phoneImg.style.opacity = '1';
                    phoneImg.style.transform = 'scale(1)';
                }, 220);
            }

            if (colorTitle) colorTitle.textContent = colorData[colorKey].title;
            if (colorGlow) colorGlow.style.background = colorData[colorKey].glow;
        });
    });
}

/* --- 5. 60Hz vs 144Hz AMOLED Display Toggle --- */
function initHzToggle() {
    const hz60Btn = document.getElementById('btn60Hz');
    const hz144Btn = document.getElementById('btn144Hz');
    const waveEl = document.querySelector('.amoled-wave');
    const statusText = document.getElementById('hzStatusText');

    if (hz60Btn && hz144Btn && waveEl) {
        hz60Btn.addEventListener('click', () => {
            hz60Btn.classList.add('active');
            hz144Btn.classList.remove('active');
            waveEl.style.animationDuration = '24s';
            if (statusText) statusText.textContent = "Standard 60Hz - Standard Motion";
        });

        hz144Btn.addEventListener('click', () => {
            hz144Btn.classList.add('active');
            hz60Btn.classList.remove('active');
            waveEl.style.animationDuration = '5s';
            if (statusText) statusText.textContent = "Ultra 144Hz - Bionic Fluid Motion Activated";
        });
    }
}

/* --- 6. Performance Dashboard Metrics & Counters --- */
function initPerformanceDashboard() {
    const numbers = document.querySelectorAll('.count-up');
    const progressFill = document.querySelector('.progress-bar-fill');
    const metricBars = document.querySelectorAll('.metric-progress-bar');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                
                // Animate Score Counter
                numbers.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    let count = 0;
                    const increment = target / 60;
                    
                    const updateCount = () => {
                        count += increment;
                        if (count < target) {
                            counter.innerText = Math.ceil(count).toLocaleString();
                            setTimeout(updateCount, 25);
                        } else {
                            counter.innerText = target.toLocaleString();
                        }
                    };
                    updateCount();
                });

                // Fill Main Score Bar
                if (progressFill) progressFill.style.width = '96%';

                // Fill Performance Metric Bars
                metricBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    if (width) bar.style.width = width;
                });
            }
        });
    }, { threshold: 0.25 });

    const perfSection = document.getElementById('performance');
    if (perfSection) observer.observe(perfSection);
}

/* --- 7. Accordion FAQ --- */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isOpen) item.classList.add('active');
        });
    });
}

/* --- 8. Lightbox Gallery --- */
function initGalleryModal() {
    const galleryCards = document.querySelectorAll('.gallery-card');
    
    const modal = document.createElement('div');
    modal.className = 'gallery-modal';
    modal.style.cssText = `
        position: fixed; inset: 0; z-index: 10000;
        background: rgba(6, 9, 19, 0.95);
        backdrop-filter: blur(20px);
        display: none; align-items: center; justify-content: center;
        padding: 2rem; cursor: pointer;
    `;
    
    const modalImg = document.createElement('img');
    modalImg.style.cssText = `
        max-width: 92%; max-height: 85vh; border-radius: 20px;
        box-shadow: 0 0 50px rgba(59, 130, 246, 0.5);
        border: 1px solid rgba(255,255,255,0.2);
    `;
    
    modal.appendChild(modalImg);
    document.body.appendChild(modal);

    galleryCards.forEach(card => {
        card.addEventListener('click', () => {
            const img = card.querySelector('img');
            if (img) {
                modalImg.src = img.src;
                modal.style.display = 'flex';
            }
        });
    });

    modal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

/* --- 9. Newsletter & Buy Now Actions --- */
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('.newsletter-input');
            if (input && input.value) {
                showToast(`VIP Access Granted! ${input.value} is subscribed for Nova launch perks.`);
                input.value = '';
            }
        });
    }
}

function handleBuyNow(tierName, price) {
    showToast(`🔥 Order Reserved! Nova X1 5G (${tierName}) locked at ${price}. Check your email.`);
}

function showToast(message) {
    let toast = document.getElementById('toastNotice');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toastNotice';
        toast.className = 'toast-notice';
        toast.innerHTML = `<i class="fas fa-circle-check" style="font-size:1.3rem;"></i> <span id="toastMsg"></span>`;
        document.body.appendChild(toast);
    }
    
    document.getElementById('toastMsg').textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4500);
}
