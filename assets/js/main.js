// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Theme toggling functionality
    setupThemeToggle();
    
    // Mobile menu functionality
    setupMobileMenu();
    
    // Navigation highlighting
    setupNavHighlighting();
    
    // Animate skill progress bars
    animateSkillBars();
    
    // Form validation
    setupFormValidation();
    
    // Animate elements on scroll
    setupScrollAnimations();
});

/**
 * Sets up theme toggle functionality
 */
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    
    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
    } else {
        htmlElement.classList.remove('dark');
    }
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        
        // Save preference
        if (htmlElement.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}

/**
 * Sets up mobile menu functionality
 */
function setupMobileMenu() {
    const hamburger = document.getElementById('hamburgerMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('hidden');
    });
    
    // Close menu when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.add('hidden');
        });
    });
}

/**
 * Highlights active navigation link based on scroll position
 */
function setupNavHighlighting() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    // Update active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100; // Offset to trigger earlier
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        // Update desktop nav
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
        
        // Update mobile nav
        mobileNavLinks.forEach(link => {
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('bg-gray-100', 'dark:bg-gray-800');
            } else {
                link.classList.remove('bg-gray-100', 'dark:bg-gray-800');
            }
        });
    });
}

/**
 * Animates skill progress bars
 */
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    // Set initial width to 0
    skillBars.forEach(bar => {
        bar.style.width = '0';
    });
    
    // Animate when in viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.getAttribute('data-progress');
                
                setTimeout(() => {
                    progressBar.style.width = `${progress}%`;
                }, 200);
                
                // Unobserve after animation
                observer.unobserve(progressBar);
            }
        });
    }, { threshold: 0.1 });
    
    // Observe each skill bar
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

/**
 * Sets up form validation
 */
function setupFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset previous error states
            const errorElements = document.querySelectorAll('.error-message');
            errorElements.forEach(el => el.classList.add('hidden'));
            
            const inputs = contactForm.querySelectorAll('input, textarea');
            inputs.forEach(input => input.classList.remove('border-red-500'));
            
            // Validate form
            let isValid = true;
            
            // Name validation
            const nameInput = document.getElementById('name');
            if (!nameInput.value.trim()) {
                document.getElementById('nameError').classList.remove('hidden');
                nameInput.classList.add('border-red-500');
                isValid = false;
            }
            
            // Email validation
            const emailInput = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                document.getElementById('emailError').classList.remove('hidden');
                emailInput.classList.add('border-red-500');
                isValid = false;
            }
            
            // Subject validation
            const subjectInput = document.getElementById('subject');
            if (!subjectInput.value.trim()) {
                document.getElementById('subjectError').classList.remove('hidden');
                subjectInput.classList.add('border-red-500');
                isValid = false;
            }
            
            // Message validation
            const messageInput = document.getElementById('message');
            if (!messageInput.value.trim()) {
                document.getElementById('messageError').classList.remove('hidden');
                messageInput.classList.add('border-red-500');
                isValid = false;
            }
            
            // If valid, process form
            if (isValid) {
                // Here you would typically send the form data to a server
                console.log('Form is valid, submitting...');
                console.log({
                    name: nameInput.value,
                    email: emailInput.value,
                    subject: subjectInput.value,
                    message: messageInput.value
                });
                
                // Show success message (in a real app, you'd wait for server response)
                const formContainer = contactForm.parentElement;
                
                // Create success message
                const successMessage = document.createElement('div');
                successMessage.className = 'text-center p-6';
                successMessage.innerHTML = `
                    <div class="text-green-500 text-5xl mb-4"><i class="fas fa-check-circle"></i></div>
                    <h3 class="text-2xl font-semibold mb-2">Message Sent!</h3>
                    <p class="mb-4">Thank you for reaching out. I'll get back to you soon.</p>
                    <button id="sendAnotherBtn" class="px-4 py-2 bg-primary-light dark:bg-primary-dark text-white font-semibold rounded-lg hover:translate-y-[-3px] hover:shadow-md transition-all duration-300">Send Another Message</button>
                `;
                
                // Hide form and show success message
                contactForm.classList.add('hidden');
                formContainer.appendChild(successMessage);
                
                // Add event listener to "Send Another" button
                document.getElementById('sendAnotherBtn').addEventListener('click', function() {
                    contactForm.reset();
                    contactForm.classList.remove('hidden');
                    successMessage.remove();
                });
            }
        });
    }
}

/**
 * Sets up animations for elements when they enter the viewport
 */
function setupScrollAnimations() {
    // Elements to animate
    const elementsToAnimate = document.querySelectorAll('.project-card, .skill-category, .education-card, .info-item');
    
    // Create observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in', 'visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    // Add initial class and observe
    elementsToAnimate.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
    
    // Typing effect for roles
    const roles = ['Software Developer', 'Web Developer', 'Machine Learning Enthusiast'];
    let roleIndex = 0;
    const typingText = document.getElementById('typingText');
    
    // Only setup if element exists
    if (typingText) {
        setInterval(() => {
            roleIndex = (roleIndex + 1) % roles.length;
            typingText.textContent = '';
            typingText.classList.remove('typing-animation');
            
            setTimeout(() => {
                typingText.textContent = roles[roleIndex];
                typingText.classList.add('typing-animation');
            }, 200);
        }, 4000);
    }
}
