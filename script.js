// Dark Mode Toggle Functionality
const darkModeToggle = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);
updateToggleIcon(currentTheme);

// Function to update toggle icon
function updateToggleIcon(theme) {
    const toggleIcon = darkModeToggle.querySelector('.toggle-icon');
    if (theme === 'dark') {
        toggleIcon.textContent = '☀️';
        toggleIcon.setAttribute('title', 'Switch to light mode');
    } else {
        toggleIcon.textContent = '🌙';
        toggleIcon.setAttribute('title', 'Switch to dark mode');
    }
}

// Toggle dark mode
darkModeToggle.addEventListener('click', function() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateToggleIcon(newTheme);
    
    // Add a subtle animation effect
    darkModeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        darkModeToggle.style.transform = 'rotate(0deg)';
    }, 300);
});

// Smooth scrolling for navigation links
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

// Contact Button Click Event
const contactBtn = document.getElementById('contactBtn');
const contactMessage = document.getElementById('contactMessage');

contactBtn.addEventListener('click', function() {
    // Scroll to contact section
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
    
    // Show animated message
    contactMessage.innerHTML = `
        <div>
            <h3 style="margin-bottom: 1rem;">Thank you for your interest!</h3>
            <p>Feel free to reach out via email or phone.</p>
            <p style="margin-top: 0.5rem; font-size: 0.9rem;">I'm always open to discussing new opportunities.</p>
        </div>
    `;
    
    // Add animation
    contactMessage.style.opacity = '0';
    contactMessage.style.transform = 'translateY(20px)';
    contactMessage.style.transition = 'all 0.5s ease';
    
    setTimeout(() => {
        contactMessage.style.opacity = '1';
        contactMessage.style.transform = 'translateY(0)';
    }, 100);
    
    // Reset message after 5 seconds
    setTimeout(() => {
        contactMessage.innerHTML = '<p>Click the button above to connect!</p>';
    }, 5000);
});

// Add scroll effect to navbar
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Initialize - show first section immediately
window.addEventListener('load', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }
});

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.borderTopColor = 'var(--accent-color)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.borderTopColor = 'var(--primary-color)';
    });
});

// Add click effect to skill tags
document.querySelectorAll('.skill-tag, .tech-tag').forEach(tag => {
    tag.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});

