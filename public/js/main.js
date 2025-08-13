// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getOffsetTop();
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Portfolio Modal Functionality
const portfolioItems = document.querySelectorAll('.portfolio-item');
const modal = document.getElementById('portfolioModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentPortfolioIndex = 0;

// Portfolio data
const portfolioData = [
    {
        title: 'Floral Nail Design',
        description: 'Spring-inspired floral pattern with delicate petals and vibrant colors',
        icon: 'fas fa-paint-brush'
    },
    {
        title: 'Glitter Ombre',
        description: 'Sparkling gradient effect with premium glitter and smooth transitions',
        icon: 'fas fa-star'
    },
    {
        title: 'Valentine Special',
        description: 'Romantic heart designs with love-themed elements and soft pinks',
        icon: 'fas fa-heart'
    },
    {
        title: 'Royal Gold',
        description: 'Luxurious gold accents with metallic finishes and elegant details',
        icon: 'fas fa-crown'
    },
    {
        title: 'Nature Inspired',
        description: 'Organic leaf patterns with earthy tones and natural beauty',
        icon: 'fas fa-leaf'
    },
    {
        title: 'Crystal Elegance',
        description: 'Sophisticated crystal designs with premium stones and geometric patterns',
        icon: 'fas fa-gem'
    }
];

// Open modal when portfolio item is clicked
portfolioItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentPortfolioIndex = index;
        openModal(index);
    });
});

// Close modal
closeBtn.addEventListener('click', closeModal);

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Navigation buttons
prevBtn.addEventListener('click', () => {
    currentPortfolioIndex = (currentPortfolioIndex - 1 + portfolioData.length) % portfolioData.length;
    updateModalContent(currentPortfolioIndex);
});

nextBtn.addEventListener('click', () => {
    currentPortfolioIndex = (currentPortfolioIndex + 1) % portfolioData.length;
    updateModalContent(currentPortfolioIndex);
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (modal.style.display === 'block') {
        if (e.key === 'Escape') {
            closeModal();
        } else if (e.key === 'ArrowLeft') {
            prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            nextBtn.click();
        }
    }
});

function openModal(index) {
    modal.style.display = 'block';
    updateModalContent(index);
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateModalContent(index) {
    const data = portfolioData[index];
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    
    // Update modal image icon
    const modalImage = document.querySelector('.modal-image');
    modalImage.innerHTML = `<i class="${data.icon}"></i>`;
}

// Form Handling
const bookingForm = document.getElementById('bookingForm');
const contactForm = document.getElementById('contactForm');

// Booking form submission
bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Validate services selection
    const selectedServices = formData.getAll('services');
    if (selectedServices.length === 0) {
        showMessage('Please select at least one service', 'error');
        return;
    }
    
    // Validate date and time
    if (!data.date || !data.time) {
        showMessage('Please select both date and time', 'error');
        return;
    }
    
    // Simulate form submission
    showMessage('Booking request submitted successfully! We will contact you soon.', 'success');
    
    // Reset form
    this.reset();
    
    // Reset date restrictions
    initializeDateAndTime();
    
    // Log form data (in real app, this would be sent to server)
    console.log('Booking Form Data:', data);
});

// Contact form submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    showMessage('Message sent successfully! We will get back to you soon.', 'success');
    
    // Reset form
    this.reset();
    
    // Log form data (in real app, this would be sent to server)
    console.log('Contact Form Data:', data);
});

// Show success/error messages
function showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert message after form
    const form = type === 'success' ? 
        (message.includes('Booking') ? bookingForm : contactForm) : 
        (message.includes('Please select') ? bookingForm : contactForm);
    
    form.parentNode.insertBefore(messageDiv, form.nextSibling);
    
    // Auto-remove message after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Enhanced Date and Time Functionality
function initializeDateAndTime() {
    const dateInput = document.getElementById('date');
    const timeSelect = document.getElementById('time');
    
    if (dateInput && timeSelect) {
        // Set minimum date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const minDate = tomorrow.toISOString().split('T')[0];
        dateInput.min = minDate;
        
        // Set maximum date to 3 months from now
        const maxDate = new Date();
        maxDate.setMonth(maxDate.getMonth() + 3);
        dateInput.max = maxDate.toISOString().split('T')[0];
        
        // Disable Sundays (closed day)
        dateInput.addEventListener('change', function() {
            const selectedDate = new Date(this.value);
            const dayOfWeek = selectedDate.getDay();
            
            if (dayOfWeek === 0) { // Sunday
                showMessage('Sorry, we are closed on Sundays. Please select another date.', 'error');
                this.value = '';
                timeSelect.value = '';
                return;
            }
            
            // Check if date is in the past
            if (selectedDate < tomorrow) {
                showMessage('Please select a future date', 'error');
                this.value = '';
                timeSelect.value = '';
                return;
            }
            
            // Update available time slots based on selected date
            updateTimeSlots(selectedDate);
        });
        
        // Initialize time slots
        updateTimeSlots(tomorrow);
    }
}

// Update available time slots based on selected date
function updateTimeSlots(selectedDate) {
    const timeSelect = document.getElementById('time');
    if (!timeSelect) return;
    
    // Clear existing options
    timeSelect.innerHTML = '<option value="">Select Time</option>';
    
    // Get day of week (0 = Sunday, 1 = Monday, etc.)
    const dayOfWeek = selectedDate.getDay();
    
    // Define available time slots for different days
    let availableTimes = [];
    
    if (dayOfWeek >= 1 && dayOfWeek <= 6) { // Monday to Saturday
        availableTimes = [
            { time: '09:00', display: '9:00 AM' },
            { time: '10:00', display: '10:00 AM' },
            { time: '11:00', display: '11:00 AM' },
            { time: '12:00', display: '12:00 PM' },
            { time: '13:00', display: '1:00 PM' },
            { time: '14:00', display: '2:00 PM' },
            { time: '15:00', display: '3:00 PM' },
            { time: '16:00', display: '4:00 PM' },
            { time: '17:00', display: '5:00 PM' }
        ];
    }
    
    // Add time options
    availableTimes.forEach(timeSlot => {
        const option = document.createElement('option');
        option.value = timeSlot.time;
        option.textContent = timeSlot.display;
        timeSelect.appendChild(option);
    });
    
    // Reset time selection
    timeSelect.value = '';
}

// Time slot selection validation
function initializeTimeValidation() {
    const timeSelect = document.getElementById('time');
    if (timeSelect) {
        timeSelect.addEventListener('change', function() {
            const selectedTime = this.value;
            if (selectedTime) {
                // Remove any existing error messages
                const existingError = document.querySelector('.time-error');
                if (existingError) {
                    existingError.remove();
                }
                
                // Show confirmation
                showMessage(`Time slot ${selectedTime} selected successfully!`, 'success');
            }
        });
    }
}

// Animate elements on scroll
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

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .portfolio-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Initialize date and time functionality
    initializeDateAndTime();
    initializeTimeValidation();
});

// Lazy loading for images (placeholder for future implementation)
function lazyLoadImages() {
    // This function would be used when real images are added
    // For now, it's a placeholder for future image optimization
    console.log('Lazy loading ready for implementation');
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Service price calculator (optional feature)
function calculateServicePrice(services) {
    const prices = {
        // In-Salon Services
        'nail-art': 25,
        'manicure': 20,
        'pedicure': 30,
        'waxing': 15,
        'threading': 10,
        
        // Gel Nail Products
        'custom-gel-pressons': 35,
        'reusable-gel-extensions': 45,
        'handmade-gel-sets': 40,
        'luxury-gel-pressons': 50,
        'personalized-gel-tips': 55
    };
    
    let total = 0;
    services.forEach(service => {
        total += prices[service] || 0;
    });
    
    return total;
}

// Add price calculation to booking form
const serviceCheckboxes = document.querySelectorAll('input[name="services"]');
if (serviceCheckboxes.length > 0) {
    serviceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateTotalPrice);
    });
}

function updateTotalPrice() {
    const selectedServices = Array.from(document.querySelectorAll('input[name="services"]:checked'))
        .map(cb => cb.value);
    
    const total = calculateServicePrice(selectedServices);
    
    // Show total price (optional feature)
    let priceDisplay = document.getElementById('price-display');
    if (!priceDisplay) {
        priceDisplay = document.createElement('div');
        priceDisplay.id = 'price-display';
        priceDisplay.className = 'price-display';
        priceDisplay.style.cssText = 'text-align: center; margin: 1rem 0; padding: 1rem; background: var(--secondary-pink); border-radius: var(--border-radius);';
        
        const form = document.getElementById('bookingForm');
        form.insertBefore(priceDisplay, form.querySelector('button'));
    }
    
    if (total > 0) {
        priceDisplay.innerHTML = `<strong>Estimated Total: $${total}</strong>`;
        priceDisplay.style.display = 'block';
    } else {
        priceDisplay.style.display = 'none';
    }
}

// Social media links (placeholder for future implementation)
function initializeSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-icon');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // In a real implementation, these would link to actual social media profiles
            const platform = link.querySelector('i').classList.contains('fa-instagram') ? 'Instagram' : 'Facebook';
            showMessage(`Redirecting to ${platform}... (placeholder)`, 'success');
        });
    });
}

// Initialize social links
document.addEventListener('DOMContentLoaded', initializeSocialLinks);

// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
    // Any additional scroll-based functionality can go here
}, 100);

window.addEventListener('scroll', debouncedScrollHandler);

// Accessibility improvements
document.addEventListener('DOMContentLoaded', () => {
    // Add ARIA labels to interactive elements
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach((item, index) => {
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-label', `View ${portfolioData[index].title} details`);
        
        // Add keyboard support for portfolio items
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                item.click();
            }
        });
    });
    
    // Add skip link for accessibility
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = 'position: absolute; top: -40px; left: 6px; background: var(--dark-pink); color: white; padding: 8px; text-decoration: none; z-index: 1001; transition: top 0.3s;';
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content landmark
    const mainContent = document.querySelector('.hero');
    if (mainContent) {
        mainContent.id = 'main-content';
        mainContent.setAttribute('role', 'main');
    }
});

// Console welcome message
console.log(`
%cWelcome to Niora by Kajal! 💅✨
%c
%cThis website is built with modern web technologies and features:
%c• Responsive design for all devices
%c• Interactive portfolio gallery
%c• Online booking system
%c• Contact forms
%c• SEO optimized
%c• Fast loading and accessible
%c
%cFor support or inquiries, contact: info@niorabykajal.com
`,
'color: #e91e63; font-size: 20px; font-weight: bold;',
'',
'color: #666; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'',
'color: #d4af37; font-size: 14px; font-weight: bold;'
);
