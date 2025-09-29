// Enhanced Property Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializePropertyPage();
});

function initializePropertyPage() {
    setupImageGallery();
    setupBookingForm();
    setupInteractiveElements();
    setupScrollEffects();
    setupUserMenu();
}

// Image Gallery Functionality
function setupImageGallery() {
    const mainImage = document.querySelector('.main-image img');
    const secondaryImages = document.querySelectorAll('.secondary-images img');
    const viewAllPhotosBtn = document.querySelector('.view-all-photos');

    // Click on secondary images to change main image
    secondaryImages.forEach(img => {
        img.addEventListener('click', function() {
            if (mainImage) {
                const tempSrc = mainImage.src;
                mainImage.src = this.src;
                this.src = tempSrc;
            }
        });
    });

    // View all photos functionality
    if (viewAllPhotosBtn) {
        viewAllPhotosBtn.addEventListener('click', function() {
            openPhotoModal();
        });
    }
}

// Photo Modal
function openPhotoModal() {
    const images = document.querySelectorAll('.property-gallery img');
    const imageUrls = Array.from(images).map(img => img.src);
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'photo-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>All Photos</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <div class="photo-grid">
                    ${imageUrls.map(url => `<img src="${url}" alt="Property photo">`).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Booking Form Functionality
function setupBookingForm() {
    const bookingForm = document.querySelector('.booking-form');
    const reserveBtn = document.querySelector('.reserve-button');
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const timeInputs = document.querySelectorAll('input[type="time"]');
    const guestsSelect = document.querySelector('select[name="guests"]');

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
        input.min = today;
    });

    // Calculate total price
    function calculateTotal() {
        const priceElement = document.querySelector('.booking-header .amount');
        if (!priceElement) return;
        
        const basePrice = parseInt(priceElement.textContent.replace(/[^0-9]/g, ''));
        const guests = parseInt(guestsSelect?.value || 1);
        const serviceFee = Math.round(basePrice * 0.14);
        const total = basePrice + serviceFee;
        
        // Update price breakdown
        updatePriceBreakdown(basePrice, serviceFee, total);
    }

    function updatePriceBreakdown(basePrice, serviceFee, total) {
        const priceBreakdown = document.querySelector('.price-breakdown');
        if (priceBreakdown) {
            priceBreakdown.innerHTML = `
                <div class="price-item">
                    <span>Base price</span>
                    <span>$${basePrice}</span>
                </div>
                <div class="price-item">
                    <span>Service fee</span>
                    <span>$${serviceFee}</span>
                </div>
                <div class="price-total">
                    <span>Total</span>
                    <span>$${total}</span>
                </div>
            `;
        }
    }

    // Form submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const bookingData = {
                date: formData.get('date'),
                time: formData.get('time'),
                endTime: formData.get('end-time'),
                guests: formData.get('guests')
            };
            
            // Validate form
            if (!bookingData.date || !bookingData.time) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            // Simulate booking process
            reserveBtn.textContent = 'Processing...';
            reserveBtn.disabled = true;
            
            setTimeout(() => {
                showNotification('Booking request sent! The host will respond within 24 hours.', 'success');
                reserveBtn.textContent = 'Reserve';
                reserveBtn.disabled = false;
            }, 2000);
        });
    }

    // Update total when inputs change
    if (guestsSelect) {
        guestsSelect.addEventListener('change', calculateTotal);
    }
    
    // Initial calculation
    calculateTotal();
}

// Interactive Elements
function setupInteractiveElements() {
    // Save/Favorite button
    const saveBtn = document.querySelector('.save-button');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const isLiked = icon.classList.contains('fas');
            
            if (isLiked) {
                icon.classList.remove('fas');
                icon.classList.add('far');
                showNotification('Removed from favorites', 'info');
            } else {
                icon.classList.remove('far');
                icon.classList.add('fas');
                showNotification('Added to favorites', 'success');
            }
        });
    }

    // Share button
    const shareBtn = document.querySelector('.share-button');
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            if (navigator.share) {
                navigator.share({
                    title: document.title,
                    url: window.location.href
                });
            } else {
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(window.location.href).then(() => {
                    showNotification('Link copied to clipboard!', 'success');
                });
            }
        });
    }

    // Contact host button
    const contactBtn = document.querySelector('.contact-host');
    if (contactBtn) {
        contactBtn.addEventListener('click', function() {
            openContactModal();
        });
    }

    // Show more/less description
    const showMoreBtn = document.querySelector('.show-more');
    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', function() {
            const description = document.querySelector('.property-description p');
            if (description.classList.contains('expanded')) {
                description.classList.remove('expanded');
                this.textContent = 'Show more';
            } else {
                description.classList.add('expanded');
                this.textContent = 'Show less';
            }
        });
    }
}

// Contact Host Modal
function openContactModal() {
    const modal = document.createElement('div');
    modal.className = 'contact-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Contact Host</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <form class="contact-form" action="#" method="post">
                    <div class="input-group">
                        <label for="message">Message</label>
                        <textarea id="message" name="message" rows="4" placeholder="Hi! I'm interested in your space..."></textarea>
                    </div>
                    <button type="submit" class="send-message-btn">Send Message</button>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });

    // Form submission
    const contactForm = modal.querySelector('.contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Message sent to host!', 'success');
        document.body.removeChild(modal);
    });
}

// Scroll Effects
function setupScrollEffects() {
    const bookingCard = document.querySelector('.booking-card');
    
    if (bookingCard) {
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset;
            const windowHeight = window.innerHeight;
            const bookingCardTop = bookingCard.offsetTop;
            
            if (scrollTop + windowHeight > bookingCardTop + 100) {
                bookingCard.classList.add('sticky');
            } else {
                bookingCard.classList.remove('sticky');
            }
        });
    }
}

// User Menu Functionality
function setupUserMenu() {
    const userMenuBtn = document.querySelector('.user-menu-btn');
    const userDropdown = document.querySelector('.user-dropdown');
    
    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('show');
        });
        
        document.addEventListener('click', function() {
            userDropdown.classList.remove('show');
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Smooth scrolling for anchor links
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