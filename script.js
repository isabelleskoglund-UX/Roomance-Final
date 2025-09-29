// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Initialize important DOM elements
    const searchResultsContainer = document.getElementById('search-results-container');
    const searchForm = document.querySelector('.search-container form');
    
    // Dropdown menu toggle
    const userButton = document.querySelector('.user-button');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    if (userButton && dropdownMenu) {
        userButton.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdownMenu.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            dropdownMenu.classList.remove('active');
        });
        
        dropdownMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Image carousel functionality
    const carouselPrevButtons = document.querySelectorAll('.carousel-prev');
    const carouselNextButtons = document.querySelectorAll('.carousel-next');
    
    // Sample image arrays for each listing (in a real app, this would come from a database)
    const listingImages = [
        [
            'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1564078516393-cf04bd966897?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ],
        [
            'https://images.unsplash.com/photo-1520881363902-a0ff4e722963?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1497215842964-222b430dc094?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ],
        [
            'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1605117882932-f9e32b03fea9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1605117503035-0c5c6e8ea5c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ],
        [
            'https://images.unsplash.com/photo-1517502884422-41eaead166d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ]
    ];
    
    // Set up carousel for each listing
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach((carousel, index) => {
        if (index < listingImages.length) {
            const images = listingImages[index];
            let currentImageIndex = 0;
            const img = carousel.querySelector('img');
            
            // Previous button
            const prevButton = carousel.querySelector('.carousel-prev');
            if (prevButton) {
                prevButton.addEventListener('click', function(e) {
                    e.preventDefault();
                    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
                    img.src = images[currentImageIndex];
                });
            }
            
            // Next button
            const nextButton = carousel.querySelector('.carousel-next');
            if (nextButton) {
                nextButton.addEventListener('click', function(e) {
                    e.preventDefault();
                    currentImageIndex = (currentImageIndex + 1) % images.length;
                    img.src = images[currentImageIndex];
                });
            }
        }
    });
    
    // Favorite button functionality
    const favoriteButtons = document.querySelectorAll('.favorite-button');
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
            }
        });
    });
    
    // Search functionality
    const searchInputs = document.querySelectorAll('.search-box input, .search-box select');
    
    // Add date picker functionality (simplified version)
    const dateInputs = document.querySelectorAll('input[placeholder="Add dates"]');
    dateInputs.forEach(input => {
        input.addEventListener('focus', function() {
            // In a real application, you would initialize a date picker library here
            if (window.logger) {
                window.logger.debug('Date picker interaction detected');
                window.logger.showNotification('Date picker feature coming soon!', 'info', 3000);
            }
        });
    });
    
    // Search functionality has been removed to eliminate console errors
    
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple message instead of the full search functionality
            if (searchResultsContainer) {
                searchResultsContainer.innerHTML = '<div class="search-message"><h2>Search functionality is currently being updated</h2><p>Please check back later for full search capabilities.</p></div>';
                searchResultsContainer.style.display = 'block';
                searchResultsContainer.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Add guest counter functionality
    const guestInputs = document.querySelectorAll('input[placeholder="Add guests"]');
    guestInputs.forEach(input => {
        input.addEventListener('focus', function() {
            // In a real application, you would show a guest counter dropdown here
            if (window.logger) {
                window.logger.debug('Guest counter interaction detected');
                window.logger.showNotification('Guest selection feature coming soon!', 'info', 3000);
            }
        });
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a, .footer a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only apply to hash links that point to sections on the same page
            const href = this.getAttribute('href');
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Responsive navigation for mobile
    const menuToggle = document.querySelector('.fa-bars');
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            // In a real application, you would toggle a mobile menu here
            if (window.logger) {
                window.logger.debug('Mobile menu toggle interaction detected');
                window.logger.showNotification('Mobile menu feature coming soon!', 'info', 3000);
            }
        });
    }
    
    // Add animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.category-card, .listing-card, .step, .testimonial');
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.classList.add('animate');
            }
        });
    };
    
    // Initial check for elements in view
    animateOnScroll();
    
    // Check for elements on scroll
    window.addEventListener('scroll', animateOnScroll);
});

// Add CSS class for animation
document.head.insertAdjacentHTML('beforeend', `
<style>
.category-card, .listing-card, .step, .testimonial {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease, transform 0.6s ease;
}
.category-card.animate, .listing-card.animate, .step.animate, .testimonial.animate {
    opacity: 1;
    transform: translateY(0);
}
.dropdown-menu.active {
    display: block;
}
</style>
`);