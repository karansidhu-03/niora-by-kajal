// Portfolio Page JavaScript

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

// Portfolio Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        // Filter gallery items
        filterGallery(filterValue);
    });
});

function filterGallery(filter) {
    galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            item.style.display = 'block';
            item.classList.add('visible');
            item.classList.remove('hidden');
        } else {
            item.style.display = 'none';
            item.classList.add('hidden');
            item.classList.remove('visible');
        }
    });
}

// Enhanced Lightbox System with Multiple Images
let currentDesign = null;
let currentImageIndex = 0;
let currentImages = [];
let touchStartX = 0;
let touchEndX = 0;

// Check if lightbox elements exist
let lightboxModal, lightboxImage, currentImageNumber, totalImages, prevBtn, nextBtn, imagePlaceholder;

// Initialize lightbox elements when DOM is ready
function initializeLightbox() {
    lightboxModal = document.getElementById('lightboxModal');
    lightboxImage = document.getElementById('lightboxImage');
    currentImageNumber = document.getElementById('currentImageNumber');
    totalImages = document.getElementById('totalImages');
    prevBtn = document.getElementById('prevBtn');
    nextBtn = document.getElementById('nextBtn');
    imagePlaceholder = document.getElementById('imagePlaceholder');
    closeLightbox = document.querySelector('.close-lightbox');
    
    if (!lightboxModal || !lightboxImage || !currentImageNumber || !totalImages || !prevBtn || !nextBtn || !imagePlaceholder || !closeLightbox) {
        console.error('Some lightbox elements are missing!');
        return false;
    }
    
    // Set up event listeners
    setupLightboxEventListeners();
    
    console.log('Lightbox elements initialized successfully');
    return true;
}

// Set up lightbox event listeners
function setupLightboxEventListeners() {
    // Close lightbox
    closeLightbox.addEventListener('click', () => {
        lightboxModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        removeTouchListeners();
    });
    
    // Close lightbox when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            lightboxModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            removeTouchListeners();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightboxModal.style.display === 'block') {
            if (e.key === 'Escape') {
                lightboxModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                removeTouchListeners();
            } else if (e.key === 'ArrowLeft') {
                previousImage();
            } else if (e.key === 'ArrowRight') {
                nextImage();
            }
        }
    });
}

// Design data with multiple images for each design
const designData = {
    'floral-spring': {
        title: 'Floral Spring Design',
        description: 'Delicate floral pattern with pastel colors. Perfect for spring and summer seasons.',
        images: [
            'images/portfolio/floral-spring-design/f1.png',
            'images/portfolio/floral-spring-design/f2.png',
            'images/portfolio/floral-spring-design/f3.png'
        ],
        category: 'nail-art'
    },
    'beautiful-nail-art': {
        title: 'Beautiful Nail Art',
        description: 'Stunning nail art design with elegant details and sophisticated patterns.',
        images: [
            'images/portfolio/beautiful-nail-art/b1.png',
            'images/portfolio/beautiful-nail-art/b2.png',
            'images/portfolio/beautiful-nail-art/b3.png'
        ],
        category: 'nail-art'
    },
    'custom-gel-pressons': {
        title: 'Custom Gel Press-Ons',
        description: 'Personalized designs for special occasions. Each set is uniquely crafted.',
        images: [
            'images/portfolio/custom-gel-pressons/g1.png',
            'images/portfolio/custom-gel-pressons/g2.png',
            'images/portfolio/custom-gel-pressons/g3.png'
        ],
        category: 'gel-pressons'
    },
    'luxury-gel-pressons': {
        title: 'Luxury Gel Press-Ons',
        description: 'Premium finishes with high-end materials and exclusive designs.',
        images: [
            'images/2.PNG',
            'images/1.PNG',
            'images/2.PNG'
        ],
        category: 'gel-pressons'
    },
    'classic-manicure': {
        title: 'Classic Manicure',
        description: 'Timeless elegance with perfect nail shaping and professional finish.',
        images: [
            'images/1.PNG',
            'images/2.PNG',
            'images/1.PNG'
        ],
        category: 'manicure'
    },
    'wedding-elegance': {
        title: 'Wedding Elegance',
        description: 'Bridal nail art with pearl and crystal accents for your special day.',
        images: [
            'images/portfolio/wedding-elegance/w1.png',
            'images/portfolio/wedding-elegance/w2.png',
            'images/portfolio/wedding-elegance/w3.png'
        ],
        category: 'special-occasions'
    },
    'holiday-sparkle': {
        title: 'Holiday Sparkle',
        description: 'Festive designs with glitter and seasonal colors for celebrations.',
        images: [
            'images/1.PNG',
            'images/2.PNG',
            'images/1.PNG'
        ],
        category: 'seasonal'
    },
    'abstract-art': {
        title: 'Abstract Art',
        description: 'Creative abstract designs with bold colors and artistic expression.',
        images: [
            'images/2.PNG',
            'images/1.PNG',
            'images/2.PNG'
        ],
        category: 'nail-art'
    },
    'handmade-gel-sets': {
        title: 'Handmade Gel Sets',
        description: 'Artisanal designs crafted with attention to detail and quality materials.',
        images: [
            'images/1.PNG',
            'images/2.PNG',
            'images/1.PNG'
        ],
        category: 'gel-pressons'
    }
};

// Lightbox elements
let closeLightbox;

// Open lightbox with design data
function openLightbox(designId) {
    console.log('openLightbox called with:', designId);
    
    if (!designData[designId]) {
        console.error('Design not found:', designId);
        return;
    }
    
    currentDesign = designId;
    currentImageIndex = 0;
    currentImages = designData[designId].images;
    
    console.log('Current images:', currentImages);
    
    updateLightboxContent();
    lightboxModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add touch event listeners for swipe
    addTouchListeners();
    
    console.log('Lightbox opened successfully');
}

// Update lightbox content
function updateLightboxContent() {
    console.log('updateLightboxContent called');
    console.log('currentDesign:', currentDesign);
    console.log('currentImages:', currentImages);
    
    if (!currentDesign || !currentImages.length) {
        console.error('No design or images available');
        return;
    }
    
    const data = designData[currentDesign];
    const currentImage = currentImages[currentImageIndex];
    
    console.log('Loading image:', currentImage);
    
    currentImageNumber.textContent = currentImageIndex + 1;
    totalImages.textContent = currentImages.length;
    
    // Load image with error handling
    lightboxImage.onload = function() {
        console.log('Image loaded successfully');
        this.style.display = 'block';
        imagePlaceholder.style.display = 'none';
    };
    
    lightboxImage.onerror = function() {
        console.error('Image failed to load:', currentImage);
        this.style.display = 'none';
        imagePlaceholder.style.display = 'flex';
    };
    
    lightboxImage.src = currentImage;
    lightboxImage.alt = `${data.title} - Image ${currentImageIndex + 1}`;
    
    // Update navigation button states
    prevBtn.style.opacity = currentImageIndex === 0 ? '0.3' : '1';
    nextBtn.style.opacity = currentImageIndex === currentImages.length - 1 ? '0.3' : '1';
    
    console.log('Lightbox content updated');
}

// Navigation functions
function previousImage() {
    if (currentImageIndex > 0) {
        currentImageIndex--;
        updateLightboxContent();
    }
}

function nextImage() {
    if (currentImageIndex < currentImages.length - 1) {
        currentImageIndex++;
        updateLightboxContent();
    }
}

// Touch/swipe functionality
function addTouchListeners() {
    const imageContainer = document.querySelector('.lightbox-image-container');
    
    imageContainer.addEventListener('touchstart', handleTouchStart, false);
    imageContainer.addEventListener('touchend', handleTouchEnd, false);
}

function handleTouchStart(event) {
    touchStartX = event.changedTouches[0].screenX;
}

function handleTouchEnd(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next image
            nextImage();
        } else {
            // Swipe right - previous image
            previousImage();
        }
    }
}

// Remove touch listeners
function removeTouchListeners() {
    const imageContainer = document.querySelector('.lightbox-image-container');
    if (imageContainer) {
        imageContainer.removeEventListener('touchstart', handleTouchStart, false);
        imageContainer.removeEventListener('touchend', handleTouchEnd, false);
    }
}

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
    const animateElements = document.querySelectorAll('.gallery-item, .stat-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Portfolio stats counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        updateCounter();
    });
}

// Start counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.portfolio-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

// Filter animation enhancement
function enhanceFilterAnimation() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Initialize filter animations
document.addEventListener('DOMContentLoaded', enhanceFilterAnimation);

// Initialize lightbox when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing lightbox...');
    
    // Initialize lightbox elements
    if (!initializeLightbox()) {
        console.error('Failed to initialize lightbox elements');
        return;
    }
    
    console.log('Lightbox ready to use!');
    
    // Test if designData is loaded
    console.log('Available designs:', Object.keys(designData));
});

// Console welcome message
console.log(`
%cPortfolio Gallery - Niora by Kajal 💅✨
%c
%cMinimalistic Lightbox Features:
%c• Multiple images per design
%c• Swipeable image gallery
%c• Touch-friendly navigation
%c• Keyboard shortcuts
%c• Responsive design
%c
%cReady to showcase your beautiful nail art!
`,
'color: #e91e63; font-size: 20px; font-weight: bold;',
'',
'color: #666; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'color: #f8b4d9; font-size: 14px;',
'',
'color: #d4af37; font-size: 14px; font-weight: bold;'
);
