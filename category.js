// Category Page JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize favorites from localStorage
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    // Initialize filter functionality
    initializeFilters();
    
    // Initialize favorites functionality
    initializeFavorites();
    
    // Initialize listing interactions
    initializeListingInteractions();
    
    // Initialize sort functionality
    initializeSortFunctionality();
});

// Filter functionality
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Toggle active state
            this.classList.toggle('active');
            
            // Apply filters
            applyFilters();
        });
    });
}

function applyFilters() {
    const activeFilters = Array.from(document.querySelectorAll('.filter-btn.active'))
        .map(btn => btn.textContent.trim().toLowerCase());
    
    const listings = document.querySelectorAll('.listing-card');
    
    listings.forEach(listing => {
        const amenities = Array.from(listing.querySelectorAll('.amenity'))
            .map(amenity => amenity.textContent.trim().toLowerCase());
        
        const shouldShow = activeFilters.length === 0 || 
            activeFilters.some(filter => amenities.includes(filter));
        
        listing.style.display = shouldShow ? 'block' : 'none';
    });
    
    // Update results count
    updateResultsCount();
}

// Favorites functionality
function initializeFavorites() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    
    favoriteButtons.forEach(button => {
        const listingId = button.closest('.listing-card').dataset.listingId;
        
        // Set initial state
        if (favorites.includes(listingId)) {
            button.classList.add('active');
            button.innerHTML = '<i class="fas fa-heart"></i>';
        }
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            toggleFavorite(listingId, this);
        });
    });
}

function toggleFavorite(listingId, button) {
    const index = favorites.indexOf(listingId);
    
    if (index > -1) {
        // Remove from favorites
        favorites.splice(index, 1);
        button.classList.remove('active');
        button.innerHTML = '<i class="far fa-heart"></i>';
    } else {
        // Add to favorites
        favorites.push(listingId);
        button.classList.add('active');
        button.innerHTML = '<i class="fas fa-heart"></i>';
        
        // Add animation
        button.style.transform = 'scale(1.2)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Save to localStorage
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Listing interactions
function initializeListingInteractions() {
    const listingCards = document.querySelectorAll('.listing-card');
    
    listingCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't navigate if clicking on favorite button
            if (e.target.closest('.favorite-btn')) {
                return;
            }
            
            // Navigate to property detail page
            const listingId = this.dataset.listingId;
            window.location.href = `property-detail.html?id=${listingId}`;
        });
        
        // Add hover effects for images
        const images = card.querySelectorAll('.listing-image img');
        if (images.length > 1) {
            let currentImageIndex = 0;
            
            card.addEventListener('mouseenter', function() {
                const interval = setInterval(() => {
                    currentImageIndex = (currentImageIndex + 1) % images.length;
                    images.forEach((img, index) => {
                        img.style.opacity = index === currentImageIndex ? '1' : '0';
                    });
                }, 1500);
                
                this.dataset.interval = interval;
            });
            
            card.addEventListener('mouseleave', function() {
                clearInterval(this.dataset.interval);
                images.forEach((img, index) => {
                    img.style.opacity = index === 0 ? '1' : '0';
                });
                currentImageIndex = 0;
            });
        }
    });
}

// Sort functionality
function initializeSortFunctionality() {
    const sortSelect = document.querySelector('.sort-select');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortListings(this.value);
        });
    }
}

function sortListings(sortBy) {
    const listingsGrid = document.querySelector('.listings-grid');
    const listings = Array.from(listingsGrid.querySelectorAll('.listing-card'));
    
    listings.sort((a, b) => {
        switch (sortBy) {
            case 'price-low':
                return getPrice(a) - getPrice(b);
            case 'price-high':
                return getPrice(b) - getPrice(a);
            case 'rating':
                return getRating(b) - getRating(a);
            case 'newest':
                return new Date(getDate(b)) - new Date(getDate(a));
            default:
                return 0;
        }
    });
    
    // Re-append sorted listings
    listings.forEach(listing => listingsGrid.appendChild(listing));
}

function getPrice(listing) {
    const priceText = listing.querySelector('.price').textContent;
    return parseInt(priceText.replace(/[^0-9]/g, ''));
}

function getRating(listing) {
    const ratingText = listing.querySelector('.rating').textContent;
    return parseFloat(ratingText) || 0;
}

function getDate(listing) {
    // For demo purposes, return a random date
    return new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28));
}

function updateResultsCount() {
    const visibleListings = document.querySelectorAll('.listing-card[style*="block"], .listing-card:not([style*="none"])');
    const totalListings = document.querySelectorAll('.listing-card');
    
    // Update category stats if exists
    const categoryStats = document.querySelector('.category-stats');
    if (categoryStats) {
        categoryStats.textContent = `${visibleListings.length} of ${totalListings.length} spaces available`;
    }
}

// Utility functions for smooth scrolling
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Search functionality within category
function initializeCategorySearch() {
    const searchInput = document.querySelector('.category-search');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const listings = document.querySelectorAll('.listing-card');
            
            listings.forEach(listing => {
                const title = listing.querySelector('h3').textContent.toLowerCase();
                const location = listing.querySelector('.location').textContent.toLowerCase();
                const amenities = Array.from(listing.querySelectorAll('.amenity'))
                    .map(amenity => amenity.textContent.toLowerCase())
                    .join(' ');
                
                const shouldShow = title.includes(searchTerm) || 
                                 location.includes(searchTerm) || 
                                 amenities.includes(searchTerm);
                
                listing.style.display = shouldShow ? 'block' : 'none';
            });
            
            updateResultsCount();
        });
    }
}

// Initialize category search if search input exists
document.addEventListener('DOMContentLoaded', function() {
    initializeCategorySearch();
});

// Add loading states for better UX
function showLoadingState() {
    const listingsGrid = document.querySelector('.listings-grid');
    listingsGrid.style.opacity = '0.5';
    listingsGrid.style.pointerEvents = 'none';
}

function hideLoadingState() {
    const listingsGrid = document.querySelector('.listings-grid');
    listingsGrid.style.opacity = '1';
    listingsGrid.style.pointerEvents = 'auto';
}

// Intersection Observer for lazy loading images
function initializeLazyLoading() {
    const images = document.querySelectorAll('.listing-image img');
    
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
    
    images.forEach(img => {
        if (img.dataset.src) {
            imageObserver.observe(img);
        }
    });
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', function() {
    initializeLazyLoading();
});