const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// ================= CURSOR =================
const cursorLens = document.querySelector('.cursor-lens');
let cursorX = 0, cursorY = 0;
let lensX = 0, lensY = 0;

document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
});

function animateCursor() {
    lensX += (cursorX - lensX) * 0.15;
    lensY += (cursorY - lensY) * 0.15;

    if (cursorLens) {
        cursorLens.style.transform = `translate(${lensX - 50}px, ${lensY - 50}px)`;
    }
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Attach cursor hover to a single element (called for static AND dynamic elements)
function attachCursorEvents(el) {
    if (!cursorLens) return;
    el.addEventListener('mouseenter', () => cursorLens.classList.add('active'));
    el.addEventListener('mouseleave', () => cursorLens.classList.remove('active'));
}

const staticInteractiveElements = document.querySelectorAll(
    'a, button, .edu-item, .exp-card, .skill-category, .connect-card'
);
staticInteractiveElements.forEach(attachCursorEvents);

// ================= SCROLL PROGRESS =================
const scrollProgress = document.querySelector('.scroll-progress .percent');

lenis.on('scroll', (e) => {
    const progress = Math.round(e.progress * 100);
    if (scrollProgress) scrollProgress.textContent = `${progress}%`;
});

// ================= THEME TOGGLE =================
const themeToggle = document.getElementById('themeToggle');
const themeText = document.getElementById('themeText');
const html = document.documentElement;

themeToggle.addEventListener('click', () => {
    if (html.getAttribute('data-theme') === 'dark') {
        html.removeAttribute('data-theme');
        themeText.textContent = 'L';
    } else {
        html.setAttribute('data-theme', 'dark');
        themeText.textContent = 'D';
    }
});

// ================= HERO DISTORTION =================
const heroTitle = document.getElementById('heroTitle');

heroTitle.addEventListener('mousemove', (e) => {
    const rect = heroTitle.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    const distortionAmount = Math.sqrt(x * x + y * y) * 20;

    gsap.to(heroTitle, {
        '--distort': distortionAmount,
        duration: 0.3,
        ease: 'power2.out'
    });
});

heroTitle.addEventListener('mouseleave', () => {
    gsap.to(heroTitle, {
        '--distort': 0,
        duration: 0.5,
        ease: 'power2.out'
    });
});

// ================= PROJECTS =================
const projectsData = [
    {
        tag: 'DISTRIBUTED AI PLATFORM',
        title: 'ScaleFlow',
        desc: 'Architected a distributed AI document intelligence platform featuring fault-tolerant task orchestration, semantic retrieval pipelines, lease-based worker scheduling, automated recovery mechanisms, and real-time observability dashboards for large-scale document processing workloads.',
        tech: ['Flask', 'React', 'Redis', 'PostgreSQL', 'Qdrant', 'Docker', 'RAG', 'Distributed Systems'],
        link: 'https://github.com/Zapperer04/ScaleFlow'
    },
    {
        tag: 'PATENT-PUBLISHED PLATFORM',
        title: 'Bhoomi Mitra',
        desc: 'Designed and developed a multilingual agricultural assistance platform that aggregates government schemes, weather intelligence, MSP data, and crop advisory services into a unified interface. Implemented scalable API integration pipelines and user-centric workflows to improve accessibility for farmers.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Flask', 'Rule-based Chatbot', 'SQLAlchemy', 'JWT Authentication'],
        link: 'https://bhoomi-mitra-rose.vercel.app/'
    },
    {
        tag: 'REPOSITORY DISCOVERY PLATFORM',
        title: 'RepoRadar',
        desc: 'Developed a repository discovery and analytics platform leveraging GitHub APIs to identify, rank, and filter repositories based on popularity, activity metrics, and relevance. Implemented dynamic search, sorting, and real-time data visualization features.',
        tech: ['React', 'GitHub API', 'JavaScript', 'REST APIs'],
        link: 'https://goat-repo-finder.vercel.app/'
    },
    {
        tag: 'SECURE URL PLATFORM',
        title: 'LinkFort',
        desc: 'A modern URL shortening service with built-in 3-layer threat detection that protects users from phishing, malware, and malicious links. Create short, safe, and trackable links with advanced security features.',
        tech: ['React', 'Flask', 'Docker', 'Redis', 'PostgreSQL', 'JWT Authentication', 'Threat Detection'],
        link: 'https://linkfort-iota.vercel.app/'
    },
    {
        tag: 'PRODUCTIVITY SYSTEM',
        title: "Doctor's Day Planner",
        desc: 'Web-based scheduling system for healthcare professionals to manage appointments, reminders, and daily workflows with persistent SQL-backed storage.',
        tech: ['HTML', 'CSS', 'JavaScript', 'SQL'],
        link: 'https://github.com/Zapperer04/Doctor-s-Day-Planner'
    },
    {
        tag: 'HACKATHON PROJECT',
        title: 'Red Sky Report',
        desc: 'A web-based application that provides real-time weather and temperature updates, alongside an interactive 3D model of Mars.',
        tech: ['HTML', 'CSS', 'JavaScript', 'API'],
        link: 'https://github.com/Zapperer04/Red-Sky-Report'
    }
];

const projectsContainer = document.getElementById('projectsContainer');

projectsData.forEach(project => {
    const card = document.createElement('div');
    card.className = 'project-card';

    card.innerHTML = `
        <div>
            <div class="project-header-card">
                <div class="project-tag">${project.tag}</div>
                <h3 class="project-title-card">${project.title}</h3>
                <p class="project-desc">${project.desc}</p>
            </div>
            <div class="project-tech">
                ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
        </div>
        <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">
            VIEW PROJECT →
        </a>
    `;

    projectsContainer.appendChild(card);

    // Attach cursor events to dynamically created cards
    attachCursorEvents(card);
});

// ================= GSAP SCROLL =================
gsap.registerPlugin(ScrollTrigger);

const projectsWrapper = document.querySelector('.projects-wrapper');
const projectsScrollContainer = document.getElementById('projectsContainer');

const getScrollAmount = () => {
    const containerWidth = projectsScrollContainer.scrollWidth;
    return -(containerWidth - window.innerWidth);
};

gsap.to(projectsScrollContainer, {
    x: getScrollAmount,
    ease: 'none',
    scrollTrigger: {
        trigger: projectsWrapper,
        start: 'top top',
        end: () => `+=${projectsScrollContainer.scrollWidth - window.innerWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true
    }
});

// ================= SCROLL ANIMATIONS =================
gsap.utils.toArray('.edu-item').forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: i * 0.1
    });
});

gsap.utils.toArray('.exp-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: i * 0.15
    });
});

gsap.utils.toArray('.skill-category').forEach((category, i) => {
    gsap.from(category, {
        scrollTrigger: {
            trigger: category,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: i * 0.1
    });
});

gsap.utils.toArray('.connect-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
        delay: i * 0.1
    });
});

window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// ================= FOOTER YEAR =================
document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const yearMain = document.getElementById('footer-year-main');
    const yearCorner = document.getElementById('footer-year-corner');
    if (yearMain) yearMain.textContent = currentYear;
    if (yearCorner) yearCorner.textContent = currentYear;
});