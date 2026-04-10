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

    cursorLens.style.transform = `translate(${lensX - 50}px, ${lensY - 50}px)`;
    requestAnimationFrame(animateCursor);
}
animateCursor();

const interactiveElements = document.querySelectorAll(
    'a, button, .edu-item, .exp-card, .project-card, .skill-category, .connect-card'
);

interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursorLens.classList.add('active'));
    el.addEventListener('mouseleave', () => cursorLens.classList.remove('active'));
});

// ================= SCROLL PROGRESS =================
const scrollProgress = document.querySelector('.scroll-progress .percent');
lenis.on('scroll', ScrollTrigger.update);

lenis.on('scroll', (e) => {
    const progress = Math.round(e.progress * 100);
    scrollProgress.textContent = `${progress}%`;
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
let distortionAmount = 0;

heroTitle.addEventListener('mousemove', (e) => {
    const rect = heroTitle.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    distortionAmount = Math.sqrt(x * x + y * y) * 20;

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
        tag: 'PATENT PUBLISHED',
        title: 'Bhoomi Mitra',
        desc: 'Multilingual farmer-assist platform delivering MSP, weather insights, government schemes, and crop advisory through a structured chatbot with API-driven data integration.',
        tech: ['Python', 'Flask', 'NLP', 'APIs', 'Frontend'],
        link: 'https://github.com/Zapperer04/Bhoomi-Mitra'
    },
    {
        tag: 'PRODUCTIVITY SYSTEM',
        title: "Doctor's Day Planner",
        desc: 'Web-based scheduling system for healthcare professionals to manage appointments, reminders, and daily workflows with persistent SQL-backed storage.',
        tech: ['HTML', 'CSS', 'JavaScript', 'SQL'],
        link: 'https://github.com/Zapperer04/Doctor-s-Day-Planner'
    },
    {
        tag: 'REACT TOOL',
        title: 'Goat Repo Finder',
        desc: 'GitHub repository discovery tool that filters and ranks repositories using GitHub API based on stars, activity, and relevance metrics.',
        tech: ['React', 'GitHub API', 'JavaScript'],
        link: 'https://github.com/Zapperer04/Goat-Repo-Finder'
    },
    {
        tag: 'FULL-STACK APPLICATION',
        title: 'LinkFort',
        desc: 'Link management platform for storing, organizing, and accessing resources efficiently through a structured interface.',
        tech: ['React', 'Node.js', 'Database'],
        link: 'https://github.com/Zapperer04/Linkfort'
    },
    {
        tag: 'SYSTEM DESIGN',
        title: 'ScaleFlow',
        desc: 'System design project focused on scalable workflows, modular architecture, and performance-oriented design thinking.',
        tech: ['System Design', 'Architecture', 'Scalability'],
        link: 'https://github.com/Zapperer04/ScaleFlow'
    },
    {
        tag: 'HACKATHON PROJECT',
        title: 'Red Sky Report',
        desc: 'Real-time emergency alert system enabling disaster reporting and coordination with location-aware notifications.',
        tech: ['React', 'Node.js', 'Firebase', 'Maps API'],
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

// ================= ANIMATIONS =================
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

gsap.from('.exp-card', {
    scrollTrigger: {
        trigger: '.exp-card',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    y: 100,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out'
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

// ================= DYNAMIC CONTENT ON LOAD =================
document.addEventListener('DOMContentLoaded', () => {
    // Update Footer Year
    const currentYear = new Date().getFullYear();
    document.getElementById('footer-year-main').textContent = currentYear;
    document.getElementById('footer-year-corner').textContent = currentYear;
});