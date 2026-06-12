// Header scroll effect
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
});

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
});

// Close nav when clicking a link or auth button
document.querySelectorAll('.nav-link, .nav-auth a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('open');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('.section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / speed;

        const updateCount = () => {
            const current = parseInt(counter.innerText) || 0;
            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                requestAnimationFrame(updateCount);
            } else {
                counter.innerText = target + '+';
            }
        };

        updateCount();
    });
}

// Trigger counter animation when hero stats come into view
const heroStats = document.querySelector('.hero-stats');
let countersAnimated = false;

if (heroStats) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(heroStats);
}

// Schedule data
const scheduleData = {
    mon: [
        { time: '6:00 AM', class: 'Strength Training', trainer: 'Alex Morgan', type: 'strength' },
        { time: '8:00 AM', class: 'Yoga Flow', trainer: 'Sarah Chen', type: 'yoga' },
        { time: '10:00 AM', class: 'HIIT', trainer: 'Emily Rodriguez', type: 'hiit' },
        { time: '12:00 PM', class: 'Boxing', trainer: 'Marcus Johnson', type: 'boxing' },
        { time: '5:00 PM', class: 'CrossFit', trainer: 'Alex Morgan', type: 'crossfit' },
        { time: '7:00 PM', class: 'Spinning', trainer: 'Emily Rodriguez', type: 'spinning' }
    ],
    tue: [
        { time: '7:00 AM', class: 'CrossFit', trainer: 'Alex Morgan', type: 'crossfit' },
        { time: '9:00 AM', class: 'Pilates', trainer: 'Sarah Chen', type: 'yoga' },
        { time: '11:00 AM', class: 'Strength Training', trainer: 'Marcus Johnson', type: 'strength' },
        { time: '4:00 PM', class: 'HIIT', trainer: 'Emily Rodriguez', type: 'hiit' },
        { time: '6:00 PM', class: 'Boxing', trainer: 'Marcus Johnson', type: 'boxing' }
    ],
    wed: [
        { time: '6:00 AM', class: 'Spinning', trainer: 'Emily Rodriguez', type: 'spinning' },
        { time: '8:00 AM', class: 'Yoga Flow', trainer: 'Sarah Chen', type: 'yoga' },
        { time: '10:00 AM', class: 'Strength Training', trainer: 'Alex Morgan', type: 'strength' },
        { time: '12:00 PM', class: 'HIIT', trainer: 'Emily Rodriguez', type: 'hiit' },
        { time: '5:00 PM', class: 'CrossFit', trainer: 'Alex Morgan', type: 'crossfit' },
        { time: '7:00 PM', class: 'Boxing', trainer: 'Marcus Johnson', type: 'boxing' }
    ],
    thu: [
        { time: '7:00 AM', class: 'HIIT', trainer: 'Emily Rodriguez', type: 'hiit' },
        { time: '9:00 AM', class: 'Strength Training', trainer: 'Alex Morgan', type: 'strength' },
        { time: '11:00 AM', class: 'Yoga Flow', trainer: 'Sarah Chen', type: 'yoga' },
        { time: '4:00 PM', class: 'CrossFit', trainer: 'Alex Morgan', type: 'crossfit' },
        { time: '6:00 PM', class: 'Spinning', trainer: 'Emily Rodriguez', type: 'spinning' }
    ],
    fri: [
        { time: '6:00 AM', class: 'Boxing', trainer: 'Marcus Johnson', type: 'boxing' },
        { time: '8:00 AM', class: 'Yoga Flow', trainer: 'Sarah Chen', type: 'yoga' },
        { time: '10:00 AM', class: 'HIIT', trainer: 'Emily Rodriguez', type: 'hiit' },
        { time: '12:00 PM', class: 'Strength Training', trainer: 'Alex Morgan', type: 'strength' },
        { time: '4:00 PM', class: 'CrossFit', trainer: 'Alex Morgan', type: 'crossfit' }
    ],
    sat: [
        { time: '7:00 AM', class: 'CrossFit', trainer: 'Alex Morgan', type: 'crossfit' },
        { time: '9:00 AM', class: 'Yoga Flow', trainer: 'Sarah Chen', type: 'yoga' },
        { time: '10:00 AM', class: 'Spinning', trainer: 'Emily Rodriguez', type: 'spinning' },
        { time: '11:00 AM', class: 'Boxing', trainer: 'Marcus Johnson', type: 'boxing' }
    ],
    sun: [
        { time: '8:00 AM', class: 'Yoga Flow', trainer: 'Sarah Chen', type: 'yoga' },
        { time: '10:00 AM', class: 'Strength Training', trainer: 'Alex Morgan', type: 'strength' },
        { time: '12:00 PM', class: 'HIIT', trainer: 'Emily Rodriguez', type: 'hiit' }
    ]
};

// Render schedule
const scheduleGrid = document.getElementById('scheduleGrid');
const scheduleTabs = document.querySelectorAll('.schedule-tab');

function renderSchedule(day) {
    const classes = scheduleData[day] || [];
    scheduleGrid.innerHTML = classes.map(cls => `
        <div class="schedule-item">
            <span class="class-type">${cls.type}</span>
            <h4>${cls.class}</h4>
            <p>Trainer: <span class="trainer-name">${cls.trainer}</span></p>
            <div class="time-slot">
                <i class="far fa-clock"></i>
                <span>${cls.time}</span>
            </div>
        </div>
    `).join('');
}

scheduleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        scheduleTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderSchedule(tab.dataset.day);
    });
});

// Render Monday by default
renderSchedule('mon');

// Testimonial slider
const testimonialCards = document.querySelectorAll('.testimonial-card');
const sliderBtns = document.querySelectorAll('.slider-btn');
let currentSlide = 0;

function showSlide(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });
    sliderBtns.forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
    });
    currentSlide = index;
}

sliderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        showSlide(parseInt(btn.dataset.index));
    });
});

// Auto-slide testimonials
setInterval(() => {
    const next = (currentSlide + 1) % testimonialCards.length;
    showSlide(next);
}, 5000);

// Contact form
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    let valid = true;

    if (!name.value.trim() || !/^[A-Za-z ]+$/.test(name.value)) {
        name.closest('.form-group').classList.add('error');
        valid = false;
    } else {
        name.closest('.form-group').classList.remove('error');
    }

    if (!email.value || !email.value.endsWith('@gmail.com')) {
        email.closest('.form-group').classList.add('error');
        valid = false;
    } else {
        email.closest('.form-group').classList.remove('error');
    }

    if (!valid) return;

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = '#22c55e';
        contactForm.reset();

        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 3000);
    }, 1000);
});

// Clear contact form errors on input
document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(input => {
    input.addEventListener('input', () => {
        input.closest('.form-group').classList.remove('error');
    });
});

// Reveal animations on scroll
const revealElements = document.querySelectorAll(
    '.class-card, .trainer-card, .pricing-card, .schedule-item, .about-grid, .contact-grid'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});
