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

// Form submission handling
const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Validate form
        if (name.trim() === '' || email.trim() === '' || subject.trim() === '' || message.trim() === '') {
            alert('Please fill in all fields');
            return;
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Show success message
        alert(`Thank you ${name}! Your message has been sent successfully.`);
        
        // Reset form
        form.reset();
    });
}

// Add active class to navigation links based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Highlight navigation on page load
window.addEventListener('load', () => {
    const sections = document.querySelectorAll('section');
    if (sections.length > 0) {
        const firstSection = sections[0].getAttribute('id');
        document.querySelectorAll('nav a').forEach(link => {
            if (link.getAttribute('href').slice(1) === firstSection) {
                link.classList.add('active');
            }
        });
    }
});

// Add animation to skill items on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill items
document.querySelectorAll('#skills li').forEach(skill => {
    skill.style.opacity = '0';
    skill.style.transform = 'translateY(20px)';
    skill.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(skill);
});

// Observe project articles
document.querySelectorAll('#projects article').forEach(article => {
    article.style.opacity = '0';
    article.style.transform = 'translateY(20px)';
    article.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(article);
});

// Add scroll-to-top button functionality
const scrollTopButton = document.createElement('button');
scrollTopButton.innerHTML = '↑';
scrollTopButton.id = 'scroll-to-top';
scrollTopButton.style.display = 'none';
scrollTopButton.style.position = 'fixed';
scrollTopButton.style.bottom = '20px';
scrollTopButton.style.right = '20px';
scrollTopButton.style.padding = '10px 15px';
scrollTopButton.style.backgroundColor = '#667eea';
scrollTopButton.style.color = 'white';
scrollTopButton.style.border = 'none';
scrollTopButton.style.borderRadius = '50%';
scrollTopButton.style.cursor = 'pointer';
scrollTopButton.style.fontSize = '1.5rem';
scrollTopButton.style.zIndex = '99';
scrollTopButton.style.transition = 'opacity 0.3s ease';
document.body.appendChild(scrollTopButton);

// Show/hide scroll-to-top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopButton.style.display = 'block';
        scrollTopButton.style.opacity = '1';
    } else {
        scrollTopButton.style.display = 'none';
        scrollTopButton.style.opacity = '0';
    }
});

// Scroll to top on button click
scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add hover effect to project articles
document.querySelectorAll('#projects article').forEach(article => {
    article.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-5px)';
    });
    
    article.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Dynamic year in footer
const year = new Date().getFullYear();
const footerText = document.querySelector('footer p:first-child');
if (footerText && !footerText.textContent.includes(year)) {
    footerText.textContent = `© ${year} Your Name. All rights reserved.`;
}

// Add loading animation to form submit button
if (form) {
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.addEventListener('click', function () {
            const originalText = this.textContent;
            this.textContent = 'Sending...';
            this.disabled = true;
            
            // Simulate sending (replace with actual backend call)
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
            }, 1000);
        });
    }
}

// Keyboard navigation for sections
let currentSectionIndex = 0;
const sections = document.querySelectorAll('section');

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
        if (currentSectionIndex < sections.length - 1) {
            currentSectionIndex++;
            sections[currentSectionIndex].scrollIntoView({ behavior: 'smooth' });
        }
    } else if (e.key === 'ArrowUp') {
        if (currentSectionIndex > 0) {
            currentSectionIndex--;
            sections[currentSectionIndex].scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Update current section on scroll
window.addEventListener('scroll', () => {
    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - window.innerHeight / 2) {
            currentSectionIndex = index;
        }
    });
});