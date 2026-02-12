// Presentation Mode Toggle
let presentationMode = false;

function togglePresentationMode() {
    presentationMode = !presentationMode;
    const body = document.body;
    const modeText = document.getElementById('mode-text');

    if (presentationMode) {
        body.classList.remove('bullets-mode');
        body.classList.add('presentation-mode');
        modeText.textContent = '📋 Madde Listesi';
    } else {
        body.classList.remove('presentation-mode');
        body.classList.add('bullets-mode');
        modeText.textContent = '📖 Sunum Modu';
    }
}

// Initialize in bullets mode
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('bullets-mode');
});

// Particle Animation
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
        ctx.fillStyle = `rgba(88, 212, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const particles = [];
const particleCount = 80;

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    // Draw connection lines
    particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.strokeStyle = `rgba(88, 212, 255, ${0.15 * (1 - distance / 120)})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        });
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

// Resize canvas
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Scroll Progress Indicator
const progressBar = document.querySelector('.progress-bar');

function updateProgressBar() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;
    progressBar.style.height = scrollPercent + '%';
}

window.addEventListener('scroll', updateProgressBar);

// Intersection Observer for Slide Animations
const slides = document.querySelectorAll('.slide');

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const slideObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

slides.forEach(slide => {
    slideObserver.observe(slide);
});

// Smooth Scroll for Links (if any)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect on background
let lastScrollY = window.pageYOffset;

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    const backgroundAnimation = document.querySelector('.background-animation');
    backgroundAnimation.style.transform = `translateY(${scrollY * 0.3}px)`;
    lastScrollY = scrollY;
});

// Enhanced hover effect for medical terms
document.querySelectorAll('.highlight').forEach(term => {
    term.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.05)';
        this.style.display = 'inline-block';
    });

    term.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// Add stagger animation to list items
slides.forEach(slide => {
    const listItems = slide.querySelectorAll('li');
    listItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
});

// Keyboard navigation (optional)
document.addEventListener('keydown', (e) => {
    const currentSection = Math.round(window.pageYOffset / window.innerHeight) + 1;

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        const nextSection = document.querySelector(`[data-section="${currentSection + 1}"]`);
        if (nextSection) {
            e.preventDefault();
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        const prevSection = document.querySelector(`[data-section="${currentSection - 1}"]`);
        if (prevSection) {
            e.preventDefault();
            prevSection.scrollIntoView({ behavior: 'smooth' });
        }
    } else if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (e.key === 'End') {
        e.preventDefault();
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
});

// Initialize
window.addEventListener('load', () => {
    updateProgressBar();

    // Show first slide immediately
    const firstSlide = document.querySelector('.slide');
    if (firstSlide) {
        firstSlide.classList.add('visible');
    }
});

// Add visual feedback for table rows
document.querySelectorAll('.comparison-table tr').forEach(row => {
    row.addEventListener('mouseenter', function () {
        this.style.transform = 'translateX(5px)';
        this.style.transition = 'transform 0.3s ease';
    });

    row.addEventListener('mouseleave', function () {
        this.style.transform = 'translateX(0)';
    });
});

// Section counter (optional - shows current section number)
function updateSectionIndicator() {
    const scrollPosition = window.pageYOffset + window.innerHeight / 2;
    const sections = document.querySelectorAll('.slide');

    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            // Current section is visible
            section.style.opacity = '1';
        }
    });
}

window.addEventListener('scroll', updateSectionIndicator);
