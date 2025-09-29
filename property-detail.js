// Property Detail Page JavaScript

// Sample property data (in a real app, this would come from a database)
const propertyData = {
    1: {
        id: 1,
        name: "Modern Downtown Loft",
        type: "event",
        location: "New York, NY",
        price: 150,
        rating: 4.9,
        reviewsCount: 28,
        host: {
            name: "Alex",
            joinedDate: "January 2018",
            reviewsCount: 245,
            responseRate: "100%",
            responseTime: "within an hour"
        },
        capacity: "Up to 12 guests · 2,000 sq ft",
        description: "This stunning downtown loft is perfect for events, photoshoots, or meetings. With floor-to-ceiling windows, exposed brick walls, and modern furnishings, this versatile space can accommodate up to 12 people comfortably.\n\nThe open floor plan features a main event area, a small kitchenette, and a separate meeting room. High-speed WiFi, a sound system, and a projector are included. The space is located in the heart of downtown, with easy access to public transportation, restaurants, and parking.",
        amenities: ["High-speed WiFi", "75\" HDTV with streaming", "Sound system", "Projector", "Seating for 12", "Kitchenette", "Air conditioning", "Paid parking"],
        images: [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1560185007-c5ca9d2c0862?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1560185008-a33f5c7b1844?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        ]
    },
    2: {
        id: 2,
        name: "Creative Co-working Space",
        type: "coworking",
        location: "San Francisco, CA",
        price: 35,
        rating: 4.8,
        reviewsCount: 42,
        host: {
            name: "Emma",
            joinedDate: "March 2019",
            reviewsCount: 156,
            responseRate: "98%",
            responseTime: "within a few hours"
        },
        capacity: "Up to 20 guests · 1,800 sq ft",
        description: "A bright and airy co-working space in the heart of San Francisco. Perfect for freelancers, remote workers, or small teams looking for a productive environment.\n\nThe space features high-speed internet, comfortable workstations, meeting rooms, and a fully stocked kitchen. Enjoy complimentary coffee and snacks throughout the day.",
        amenities: ["High-speed WiFi", "Standing desks", "Meeting rooms", "Coffee & snacks", "Printer & scanner", "Lounge area", "Kitchen", "24/7 access"],
        images: [
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        ]
    },
    3: {
        id: 3,
        name: "Photography Studio",
        type: "studio",
        location: "Los Angeles, CA",
        price: 95,
        rating: 4.7,
        reviewsCount: 36,
        host: {
            name: "Michael",
            joinedDate: "June 2020",
            reviewsCount: 89,
            responseRate: "95%",
            responseTime: "within a day"
        },
        capacity: "Up to 8 guests · 1,200 sq ft",
        description: "Professional photography studio with excellent natural light and a variety of backdrops. Perfect for portrait sessions, product photography, or small video shoots.\n\nThe studio comes equipped with professional lighting equipment, backdrops, and basic props. There's also a makeup area and changing room for models.",
        amenities: ["Professional lighting", "Multiple backdrops", "Makeup area", "Changing room", "WiFi", "Props available", "Equipment rental", "Air conditioning"],
        images: [
            "https://images.unsplash.com/photo-1574359411659-11a4b39013d0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1585413833541-a5c9c8df6914?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1520333789090-1afc82db536a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1554941829-202a0b2403b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        ]
    },
    4: {
        id: 4,
        name: "Rooftop Event Space",
        type: "event",
        location: "Chicago, IL",
        price: 200,
        rating: 4.9,
        reviewsCount: 52,
        host: {
            name: "Sarah",
            joinedDate: "April 2017",
            reviewsCount: 312,
            responseRate: "100%",
            responseTime: "within an hour"
        },
        capacity: "Up to 50 guests · 3,000 sq ft",
        description: "Stunning rooftop venue with panoramic views of the Chicago skyline. Perfect for corporate events, private parties, or wedding receptions.\n\nThe space features indoor and outdoor areas, a built-in bar, sound system, and ambient lighting. Catering services are available upon request.",
        amenities: ["Panoramic views", "Indoor/outdoor space", "Built-in bar", "Sound system", "Ambient lighting", "Catering available", "Restrooms", "Elevator access"],
        images: [
            "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        ]
    },
    // Featured Spaces from Homepage
    "modern-event-space": {
        id: "modern-event-space",
        name: "Modern Event Space in Downtown",
        type: "event",
        location: "Downtown, New York",
        price: 250,
        rating: 4.9,
        reviewsCount: 124,
        host: {
            name: "Marcus",
            joinedDate: "March 2019",
            reviewsCount: 124,
            responseRate: "100%",
            responseTime: "within an hour",
            avatar: "https://randomuser.me/api/portraits/men/45.jpg"
        },
        capacity: "Up to 100 guests · 3,500 sq ft · Downtown Manhattan",
        description: "Welcome to Manhattan's premier modern event space, perfectly situated in the heart of Downtown. This stunning 3,500 square foot venue combines contemporary design with state-of-the-art technology to create an unforgettable experience for your special event.\n\nThe space features soaring 20-foot ceilings, floor-to-ceiling windows offering breathtaking city views, and a sophisticated neutral color palette that serves as the perfect backdrop for any occasion. Whether you're planning a corporate gala, wedding reception, product launch, or private celebration, our versatile layout can be customized to meet your specific needs.\n\nOur professional-grade sound system ensures crystal-clear audio throughout the space, while our customizable LED lighting system allows you to set the perfect ambiance for your event. The adjacent catering kitchen is fully equipped for on-site food preparation, and we maintain relationships with the city's top catering companies.\n\nLocated just steps from major subway lines and with complimentary valet parking, your guests will have easy access to this exceptional venue. Our dedicated event coordinator will work with you from planning to execution to ensure every detail is perfect.",
        amenities: ["High-speed WiFi", "Professional sound system", "LED lighting system", "Catering kitchen", "Valet parking", "Climate control", "Private restrooms", "Lounge area", "Full bar setup", "Photo-friendly backdrop"],
        images: [
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        ]
    },
    "cozy-coworking-garden": {
        id: "cozy-coworking-garden",
        name: "Cozy Co-working Space with Garden View",
        type: "coworking",
        location: "Brooklyn, New York",
        price: 45,
        rating: 4.8,
        reviewsCount: 89,
        host: {
            name: "Elena",
            joinedDate: "June 2020",
            reviewsCount: 89,
            responseRate: "98%",
            responseTime: "within 2 hours",
            avatar: "https://randomuser.me/api/portraits/women/28.jpg"
        },
        capacity: "Up to 15 guests · 1,200 sq ft · Garden View",
        description: "Escape the hustle and bustle in this serene co-working space overlooking a beautiful private garden. Located in a charming Brooklyn brownstone, this space offers the perfect blend of productivity and tranquility for remote workers, freelancers, and small teams.\n\nThe space features large windows that flood the room with natural light, comfortable ergonomic furniture, and a peaceful garden view that inspires creativity. With high-speed internet, printing facilities, and a fully equipped kitchenette, you'll have everything you need for a productive workday.\n\nThe garden-facing workspace includes both individual workstations and collaborative areas, making it ideal for solo work or team projects. Enjoy complimentary coffee and tea throughout the day, and take breaks in the outdoor garden space when weather permits.\n\nConveniently located near multiple subway lines and local cafes, this space offers easy access while providing a quiet retreat from the city's energy.",
        amenities: ["High-speed WiFi", "Garden view", "Ergonomic furniture", "Printing facilities", "Kitchenette", "Coffee & tea", "Outdoor garden access", "Natural light", "Quiet environment", "Flexible seating"],
        images: [
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        ]
    },
    "professional-photography-studio": {
        id: "professional-photography-studio",
        name: "Professional Photography Studio",
        type: "studio",
        location: "SoHo, New York",
        price: 120,
        rating: 4.7,
        reviewsCount: 156,
        host: {
            name: "David",
            joinedDate: "January 2018",
            reviewsCount: 156,
            responseRate: "95%",
            responseTime: "within 4 hours",
            avatar: "https://randomuser.me/api/portraits/men/32.jpg"
        },
        capacity: "Up to 10 guests · 1,800 sq ft · Professional Studio",
        description: "Step into this world-class photography studio in the heart of SoHo, designed for professional photographers, content creators, and brands seeking the perfect shooting environment. This meticulously designed space offers everything you need for high-quality photo and video production.\n\nThe studio features a variety of seamless backdrops, professional lighting equipment, and a spacious shooting area with 12-foot ceilings. Whether you're shooting portraits, fashion, products, or commercial content, this versatile space can accommodate projects of all sizes.\n\nEquipped with state-of-the-art lighting systems, including continuous LED panels and strobe lights, you'll have complete control over your lighting setup. The studio also includes a comfortable client lounge, makeup station, and wardrobe area for seamless production workflow.\n\nLocated in trendy SoHo with easy access to fashion districts and creative agencies, this studio is the perfect base for your next creative project.",
        amenities: ["Professional lighting", "Multiple backdrops", "Makeup station", "Wardrobe area", "Client lounge", "Equipment rental", "High ceilings", "Natural light option", "WiFi", "Parking nearby"],
        images: [
            "https://images.unsplash.com/photo-1574359411659-11a4b39013d0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1585413833541-a5c9c8df6914?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1520333789090-1afc82db536a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1554941829-202a0b2403b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        ]
    },
    "executive-conference-room": {
        id: "executive-conference-room",
        name: "Executive Conference Room",
        type: "meeting",
        location: "Midtown, New York",
        price: 85,
        rating: 4.9,
        reviewsCount: 203,
        host: {
            name: "Jennifer",
            joinedDate: "September 2017",
            reviewsCount: 203,
            responseRate: "100%",
            responseTime: "within 30 minutes",
            avatar: "https://randomuser.me/api/portraits/women/42.jpg"
        },
        capacity: "Up to 16 guests · 800 sq ft · Executive Level",
        description: "Impress your clients and colleagues in this sophisticated executive conference room located in a prestigious Midtown Manhattan building. This premium meeting space is designed for high-level business meetings, board presentations, and important client discussions.\n\nThe conference room features a large mahogany table that seats up to 16 people comfortably, with executive leather chairs and a professional atmosphere that commands respect. Floor-to-ceiling windows provide natural light and stunning city views, creating an inspiring environment for productive meetings.\n\nEquipped with the latest presentation technology including a 75-inch 4K display, wireless presentation capabilities, and crystal-clear audio conferencing system, you'll have everything needed for seamless presentations and video calls. The room also includes a private entrance, coat closet, and adjacent break area.\n\nLocated in the heart of Midtown with easy access to Grand Central, Penn Station, and major business districts, this conference room offers the perfect setting for your most important meetings.",
        amenities: ["75-inch 4K display", "Wireless presentation", "Audio conferencing", "Executive seating", "City views", "Private entrance", "Coat closet", "Break area", "High-speed WiFi", "Catering available"],
        images: [
            "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        ]
    }
};

// Get property ID from URL
function getPropertyIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// Amenity icon mapping
const amenityIcons = {
    'High-speed WiFi': 'fas fa-wifi',
    'WiFi': 'fas fa-wifi',
    '75" HDTV with streaming': 'fas fa-tv',
    'HDTV': 'fas fa-tv',
    'Sound system': 'fas fa-volume-up',
    'Projector': 'fas fa-video',
    'Seating for 12': 'fas fa-chair',
    'Seating': 'fas fa-chair',
    'Kitchenette': 'fas fa-utensils',
    'Kitchen': 'fas fa-utensils',
    'Air conditioning': 'fas fa-snowflake',
    'Paid parking': 'fas fa-car',
    'Parking': 'fas fa-car',
    'Professional lighting': 'fas fa-lightbulb',
    'Multiple backdrops': 'fas fa-image',
    'Makeup area': 'fas fa-palette',
    'Changing room': 'fas fa-door-open',
    'Props available': 'fas fa-box',
    'Equipment rental': 'fas fa-tools',
    'Standing desks': 'fas fa-laptop',
    'Meeting rooms': 'fas fa-users',
    'Coffee & snacks': 'fas fa-coffee',
    'Printer & scanner': 'fas fa-print',
    'Lounge area': 'fas fa-couch',
    '24/7 access': 'fas fa-clock',
    'Panoramic views': 'fas fa-mountain',
    'Indoor/outdoor space': 'fas fa-tree',
    'Built-in bar': 'fas fa-glass-martini-alt',
    'Ambient lighting': 'fas fa-lightbulb',
    'Catering available': 'fas fa-utensils',
    'Restrooms': 'fas fa-restroom',
    'Elevator access': 'fas fa-elevator',
    'LED lighting system': 'fas fa-lightbulb',
    'Catering kitchen': 'fas fa-utensils',
    'Valet parking': 'fas fa-car-side',
    'Climate control': 'fas fa-thermometer-half',
    'Private restrooms': 'fas fa-restroom',
    'Full bar setup': 'fas fa-glass-martini-alt',
    'Photo-friendly backdrop': 'fas fa-camera',
    'Garden view': 'fas fa-leaf',
    'Ergonomic furniture': 'fas fa-chair',
    'Printing facilities': 'fas fa-print',
    'Coffee & tea': 'fas fa-coffee',
    'Outdoor garden access': 'fas fa-seedling',
    'Natural light': 'fas fa-sun',
    'Quiet environment': 'fas fa-volume-mute',
    'Flexible seating': 'fas fa-chair',
    'High ceilings': 'fas fa-arrows-alt-v',
    'Natural light option': 'fas fa-sun',
    'Parking nearby': 'fas fa-car',
    '75-inch 4K display': 'fas fa-tv',
    'Wireless presentation': 'fas fa-wifi',
    'Audio conferencing': 'fas fa-microphone',
    'Executive seating': 'fas fa-chair',
    'City views': 'fas fa-city',
    'Private entrance': 'fas fa-door-open',
    'Coat closet': 'fas fa-tshirt',
    'Break area': 'fas fa-coffee'
};

// Populate amenities function
function populateAmenities(amenities) {
    const amenitiesGrid = document.getElementById('amenities-grid');
    if (!amenitiesGrid) return;
    
    amenitiesGrid.innerHTML = '';
    
    // Show first 8 amenities initially
    const displayAmenities = amenities.slice(0, 8);
    
    displayAmenities.forEach(amenity => {
        const amenityElement = document.createElement('div');
        amenityElement.className = 'amenity';
        
        const icon = amenityIcons[amenity] || 'fas fa-check';
        
        amenityElement.innerHTML = `
            <i class="${icon}"></i>
            <span>${amenity}</span>
        `;
        
        amenitiesGrid.appendChild(amenityElement);
    });
    
    // Update show all amenities button if there are more amenities
    const showAllButton = document.querySelector('.show-all-amenities');
    if (showAllButton && amenities.length > 8) {
        showAllButton.textContent = `Show all ${amenities.length} amenities`;
    } else if (showAllButton) {
        showAllButton.style.display = 'none';
    }
}

// Load property details
function loadPropertyDetails() {
    try {
        const propertyId = getPropertyIdFromUrl();
        
        if (!propertyId) {
            if (window.logger) {
                window.logger.warn('No property ID found in URL');
            }
            showPropertyNotFound('No property ID specified');
            return;
        }
        
        if (!propertyData[propertyId]) {
            if (window.logger) {
                window.logger.warn(`Property not found for ID: ${propertyId}`);
            }
            showPropertyNotFound(`Property with ID "${propertyId}" not found`);
            return;
        }
        
        if (window.logger) {
            window.logger.info(`Loading property details for: ${propertyId}`);
        }

        const property = propertyData[propertyId];
    
    // Update page title
    document.title = `${property.name} - Roomance`;
    
    // Update property details
    document.getElementById('property-name').textContent = property.name;
    document.getElementById('property-rating').textContent = property.rating;
    document.getElementById('reviews-count').textContent = property.reviewsCount;
    document.getElementById('property-location').textContent = property.location;
    // Use image utility for main image
    const mainImage = document.getElementById('main-property-image');
    if (window.imageUtils) {
        window.imageUtils.loadImageWithFallback(mainImage, property.images[0], property.type);
    } else {
        mainImage.src = property.images[0];
    }
    document.getElementById('host-name').textContent = property.host.name;
    document.getElementById('property-capacity').textContent = property.capacity;
    document.getElementById('property-description').textContent = property.description;
    document.getElementById('property-price').textContent = property.price;
    document.getElementById('booking-rating').textContent = property.rating;
    document.getElementById('booking-reviews-count').textContent = property.reviewsCount;
    document.getElementById('reviews-rating').textContent = property.rating;
    document.getElementById('total-reviews-count').textContent = property.reviewsCount;
    
    // Update additional property details
    document.getElementById('property-capacity-detail').textContent = property.capacity;
    document.getElementById('property-type-detail').textContent = property.type.charAt(0).toUpperCase() + property.type.slice(1) + ' space';
    
    // Update pricing details
    document.getElementById('base-price').textContent = property.price;
    document.getElementById('subtotal').textContent = property.price;
    
    // Populate amenities dynamically
    populateAmenities(property.amenities);
    
    // Update secondary images
    const secondaryImages = document.querySelectorAll('.secondary-images img');
    for (let i = 0; i < secondaryImages.length; i++) {
        if (property.images[i + 1]) {
            if (window.imageUtils) {
                window.imageUtils.loadImageWithFallback(secondaryImages[i], property.images[i + 1], property.type);
            } else {
                secondaryImages[i].src = property.images[i + 1];
            }
        }
    }
    
    // Set up event listeners
    setupEventListeners();
    
    } catch (error) {
        if (window.logger) {
            window.logger.error('Error in loadPropertyDetails', error);
        }
        showPropertyNotFound('An error occurred while loading the property');
        return;
    }
}

// Helper function to show property not found message
function showPropertyNotFound(message) {
    const container = document.querySelector('.property-detail-page');
    if (container) {
        container.innerHTML = `
            <div class="container">
                <div class="error-message">
                    <h2>Property not found</h2>
                    <p>Sorry, the property you're looking for doesn't exist or has been removed.</p>
                    <p><small>${message}</small></p>
                    <a href="index.html" class="back-button">Back to Home</a>
                </div>
            </div>
        `;
    }
}

// Set up event listeners
function setupEventListeners() {
    // Show more description
    const showMoreButton = document.querySelector('.show-more');
    if (showMoreButton) {
        showMoreButton.addEventListener('click', function() {
            const description = document.getElementById('property-description');
            if (description.style.maxHeight) {
                description.style.maxHeight = null;
                this.textContent = 'Show more';
            } else {
                description.style.maxHeight = '1000px';
                this.textContent = 'Show less';
            }
        });
    }
    
    // Booking form submission
    const bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (window.logger) {
                window.logger.info('Booking form submission attempted');
                window.logger.showNotification('Booking feature will be implemented soon!', 'info', 4000);
            }
        });
    }
    
    // View all photos button
    const viewAllPhotosButton = document.querySelector('.view-all-photos');
    if (viewAllPhotosButton) {
        viewAllPhotosButton.addEventListener('click', function() {
            if (window.logger) {
                window.logger.info('Photo gallery requested');
                window.logger.showNotification('Photo gallery feature will be implemented soon!', 'info', 4000);
            }
        });
    }
    
    // Show all amenities button
    const showAllAmenitiesButton = document.querySelector('.show-all-amenities');
    if (showAllAmenitiesButton) {
        showAllAmenitiesButton.addEventListener('click', function() {
            if (window.logger) {
                window.logger.info('Full amenities list requested');
                window.logger.showNotification('Full amenities list will be implemented soon!', 'info', 4000);
            }
        });
    }
    
    // Show all reviews button
    const showAllReviewsButton = document.querySelector('.show-all-reviews');
    if (showAllReviewsButton) {
        showAllReviewsButton.addEventListener('click', function() {
            if (window.logger) {
                window.logger.info('Full reviews list requested');
                window.logger.showNotification('Full reviews list will be implemented soon!', 'info', 4000);
            }
        });
    }
    
    // Contact host button
    const contactHostButton = document.querySelector('.contact-host');
    if (contactHostButton) {
        contactHostButton.addEventListener('click', function() {
            if (window.logger) {
                window.logger.info('Contact host requested');
                window.logger.showNotification('Contact host feature will be implemented soon!', 'info', 4000);
            }
        });
    }
    
    // Save button
    const saveButton = document.querySelector('.save-button');
    if (saveButton) {
        saveButton.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                if (window.logger) {
                    window.logger.info('Property saved to favorites');
                    window.logger.showNotification('Property saved to your favorites!', 'success', 3000);
                }
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                if (window.logger) {
                    window.logger.info('Property removed from favorites');
                    window.logger.showNotification('Property removed from your favorites!', 'info', 3000);
                }
            }
        });
    }
}

// Initialize when DOM is loaded - only on property detail pages
document.addEventListener('DOMContentLoaded', function() {
    // Only initialize if we're on a property detail page (not a landing page)
    if (document.querySelector('.property-detail-page')) {
        loadPropertyDetails();
    }
});