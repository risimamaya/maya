// Initialize Lenis
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// --- Custom Cursor ---
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Immediate cursor follow
    gsap.to(cursor, {
        duration: 0,
        x: mouseX,
        y: mouseY,
    });
});

// Smoother follower loop
gsap.ticker.add(() => {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    
    gsap.set(follower, {
        x: followerX,
        y: followerY
    });
});

// Cursor active states
const links = document.querySelectorAll('a, .magnetic');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursor.classList.add('active');
        follower.classList.add('active');
    });
    link.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
        follower.classList.remove('active');
    });
});

// --- Magnetic Elements ---
const magneticEls = document.querySelectorAll('.magnetic');
magneticEls.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const strength = el.dataset.strength || 20;

        gsap.to(el, {
            duration: 0.5,
            x: (x / rect.width) * strength,
            y: (y / rect.height) * strength,
            ease: "power2.out"
        });
    });

    el.addEventListener('mouseleave', () => {
        gsap.to(el, {
            duration: 0.7,
            x: 0,
            y: 0,
            ease: "elastic.out(1, 0.3)"
        });
    });
});


// --- Animations ---

// Split Text
const splitTypes = document.querySelectorAll('.split-text');
splitTypes.forEach((char, i) => {
    const text = new SplitType(char, { types: 'chars,words' })

    gsap.from(text.chars, {
        scrollTrigger: {
            trigger: char,
            start: 'top 80%',
            end: 'top 20%',
            scrub: false,
            toggleActions: 'play none none reverse'
        },
        y: 100,
        opacity: 0,
        stagger: 0.05,
        duration: 1,
        ease: 'power4.out'
    });
});

// Standard Text Reveal
const revealTexts = document.querySelectorAll('.reveal-text');
revealTexts.forEach((text) => {
    gsap.from(text, {
        scrollTrigger: {
            trigger: text,
            start: 'top 85%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// Hero Animation on Load
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    tl.from('.nav', {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    })
    .from('.hero-subtitle', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, "-=0.5")
    .from('.hero-title .line-inner', {
        y: 200,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power4.out',
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)'
    }, "-=0.6")
    .from('.reveal-text-delay', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    }, "-=0.5")
    .from('.scroll-indicator', {
        opacity: 0,
        duration: 1
    }, "-=0.5");
});

// About Image Reveal and Parallax
gsap.to('.about-image-reveal', {
    scrollTrigger: {
        trigger: '.about-image-wrapper',
        start: 'top 70%',
    },
    height: 0,
    duration: 1.5,
    ease: 'power4.inOut'
});

gsap.to('.about-image', {
    scrollTrigger: {
        trigger: '.about-image-wrapper',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
    },
    y: 100, /* move image down slightly as we scroll */
    ease: 'none'
});

// Project Cards Stagger
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%'
        },
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// Background Shapes Parallax
gsap.to('.shape-1', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    },
    y: 200,
    scale: 1.2
});
gsap.to('.shape-2', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    },
    y: -150,
    x: 100
});
