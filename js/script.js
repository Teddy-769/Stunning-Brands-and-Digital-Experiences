/* ============================================== */
/* FAQ ACCORDION TOGGLE */
/* ============================================== */
function toggleFaq(button) {
    // Get the siblings of the button
    const faqItem = button.parentElement;
    const faqAnswer = faqItem.querySelector('.faq-answer');
    
    // Close other open FAQs
    const allFaqItems = document.querySelectorAll('.faq-item');
    allFaqItems.forEach(item => {
        const otherQuestion = item.querySelector('.faq-question');
        const otherAnswer = item.querySelector('.faq-answer');
        
        if (item !== faqItem) {
            otherQuestion.classList.remove('active');
            otherAnswer.classList.remove('active');
        }
    });
    
    // Toggle current FAQ
    button.classList.toggle('active');
    faqAnswer.classList.toggle('active');
}

/* ============================================== */
/* SMOOTH SCROLL ENHANCEMENT */
/* ============================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        // Only prevent default if it's pointing to an element
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/* ============================================== */
/* SCROLL REVEAL ANIMATION */
/* ============================================== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements on page load
window.addEventListener('load', function() {
    document.querySelectorAll('.project, .process-card, .stat-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

/* ============================================== */
/* ACTIVE NAV LINK HIGHLIGHTING */
/* ============================================== */
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.style.opacity = '1';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.opacity = '0.6';
        }
    });
});

/* ============================================== */
/* RESIZE HANDLER FOR RESPONSIVE ADJUSTMENTS */
/* ============================================== */
window.addEventListener('resize', function() {
    // Optional: Add any responsive adjustments needed
    const viewport = window.innerWidth;
    
    if (viewport < 768) {
        // Mobile adjustments if needed
    } else if (viewport < 1024) {
        // Tablet adjustments if needed
    } else {
        // Desktop adjustments if needed
    }
});

/* ============================================== */
/* PAGE LOAD ANIMATIONS */
/* ============================================== */
window.addEventListener('load', function() {
    // Fade in hero section on load
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.animation = 'fadeIn 0.8s ease-out';
    }
});

// Add fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
