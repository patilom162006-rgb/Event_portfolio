// Premium Corporate Event Venues - JavaScript Functionality
// Complete interactive features for the webpage

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // MOBILE NAVIGATION FUNCTIONALITY
    // ============================================
    
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav__link');
    
    // Toggle mobile menu
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
    
    
    // ============================================
    // SMOOTH SCROLLING & ACTIVE NAVIGATION
    // ============================================
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active navigation link on scroll
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const headerHeight = document.querySelector('.header').offsetHeight;
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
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
    
    // Listen for scroll events
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                updateActiveNavLink();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    
    // ============================================
    // FAQ ACCORDION FUNCTIONALITY
    // ============================================
    
    const faqItems = document.querySelectorAll('.faq__item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq__question');
        const answer = item.querySelector('.faq__answer');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const otherAnswer = otherItem.querySelector('.faq__answer');
                otherAnswer.style.maxHeight = '0';
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
    
    
    // ============================================
    // CONTACT FORM FUNCTIONALITY
    // ============================================
    
    const contactForm = document.getElementById('contactForm');
    const formInputs = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        eventType: document.getElementById('eventType'),
        message: document.getElementById('message')
    };
    
    const formErrors = {
        name: document.getElementById('nameError'),
        email: document.getElementById('emailError'),
        phone: document.getElementById('phoneError'),
        message: document.getElementById('messageError')
    };
    
    const formSuccess = document.getElementById('formSuccess');
    
    // Validation functions
    function validateName(name) {
        return name.trim().length >= 2;
    }
    
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }
    
    function validatePhone(phone) {
        if (!phone.trim()) return true; // Phone is optional
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }
    
    function validateMessage(message) {
        return message.trim().length >= 10;
    }
    
    // Show error function
    function showError(field, message) {
        const errorElement = formErrors[field];
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
        formInputs[field].style.borderColor = 'var(--color-error)';
    }
    
    // Clear error function
    function clearError(field) {
        const errorElement = formErrors[field];
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
        formInputs[field].style.borderColor = '';
    }
    
    // Clear all errors
    function clearAllErrors() {
        Object.keys(formErrors).forEach(field => {
            clearError(field);
        });
        formSuccess.classList.remove('show');
    }
    
    // Real-time validation
    if (formInputs.name) {
        formInputs.name.addEventListener('blur', function() {
            if (!validateName(this.value)) {
                showError('name', 'Please enter a valid name (at least 2 characters)');
            } else {
                clearError('name');
            }
        });
    }
    
    if (formInputs.email) {
        formInputs.email.addEventListener('blur', function() {
            if (!validateEmail(this.value)) {
                showError('email', 'Please enter a valid email address');
            } else {
                clearError('email');
            }
        });
    }
    
    if (formInputs.phone) {
        formInputs.phone.addEventListener('blur', function() {
            if (!validatePhone(this.value)) {
                showError('phone', 'Please enter a valid phone number');
            } else {
                clearError('phone');
            }
        });
    }
    
    if (formInputs.message) {
        formInputs.message.addEventListener('blur', function() {
            if (!validateMessage(this.value)) {
                showError('message', 'Please enter a message (at least 10 characters)');
            } else {
                clearError('message');
            }
        });
    }
    
    // Form submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            clearAllErrors();
            
            let isValid = true;
            
            // Validate all fields
            if (!validateName(formInputs.name.value)) {
                showError('name', 'Please enter a valid name (at least 2 characters)');
                isValid = false;
            }
            
            if (!validateEmail(formInputs.email.value)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            }
            
            if (!validatePhone(formInputs.phone.value)) {
                showError('phone', 'Please enter a valid phone number');
                isValid = false;
            }
            
            if (!validateMessage(formInputs.message.value)) {
                showError('message', 'Please enter a message (at least 10 characters)');
                isValid = false;
            }
            
            if (isValid) {
                // Simulate form submission
                const submitButton = this.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                
                submitButton.textContent = 'Sending...';
                submitButton.disabled = true;
                
                // Simulate API call delay
                setTimeout(() => {
                    formSuccess.innerHTML = `
                        <strong>Thank you for your inquiry!</strong><br>
                        We have received your message and will get back to you within 24 hours.
                    `;
                    formSuccess.classList.add('show');
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Reset button
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    
                    // Scroll to success message
                    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 2000);
            } else {
                // Scroll to first error
                const firstError = this.querySelector('.form-error.show');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    }
    
    
    // ============================================
    // THEME TOGGLE (Optional Enhancement)
    // ============================================
    
    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-color-scheme', currentTheme);
    
    // Theme toggle function (can be called from a button if added)
    window.toggleTheme = function() {
        const currentTheme = document.documentElement.getAttribute('data-color-scheme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-color-scheme', newTheme);
        localStorage.setItem('theme', newTheme);
    };
    
    
    // ============================================
    // PERFORMANCE OPTIMIZATIONS
    // ============================================
    
    // Lazy loading for images (if any are added later)
    const images = document.querySelectorAll('img[data-src]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    
    // ============================================
    // ANALYTICS & TRACKING (Optional)
    // ============================================
    
    // Track form submissions
    window.trackFormSubmission = function(eventType) {
        // Integration point for analytics services
        console.log('Form submitted:', eventType);
        
        // Example: Google Analytics 4
        // gtag('event', 'form_submit', {
        //     event_category: 'engagement',
        //     event_label: eventType
        // });
    };
    
    // Track navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const section = this.getAttribute('href').replace('#', '');
            console.log('Navigation clicked:', section);
            
            // Example: Google Analytics 4
            // gtag('event', 'nav_click', {
            //     event_category: 'navigation',
            //     event_label: section
            // });
        });
    });
    
    
    // ============================================
    // ACCESSIBILITY ENHANCEMENTS
    // ============================================
    
    // Escape key to close mobile menu
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
    
    // Focus management for mobile menu
    navToggle.addEventListener('click', function() {
        if (navMenu.classList.contains('active')) {
            // Focus first menu item when menu opens
            setTimeout(() => {
                const firstLink = navMenu.querySelector('.nav__link');
                if (firstLink) firstLink.focus();
            }, 100);
        }
    });
    
    // Reduce motion for users who prefer it
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        // Override smooth scrolling for reduced motion users
        document.documentElement.style.scrollBehavior = 'auto';
    }
    
    
    // ============================================
    // INITIALIZATION COMPLETE
    // ============================================
    
    console.log('Premium Corporate Event Venues website initialized successfully!');
    
    // Set initial active nav link
    updateActiveNavLink();
});


// ============================================
// UTILITY FUNCTIONS (Global Scope)
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Smooth scroll to element (alternative implementation)
function scrollToElement(elementId, offset = 0) {
    const element = document.getElementById(elementId);
    if (element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = element.offsetTop - headerHeight - offset;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

