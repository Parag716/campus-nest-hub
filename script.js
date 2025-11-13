// ===== CAMPUSNEST HUB - JAVASCRIPT FUNCTIONALITY =====

// Sample data for hostels and mess
const hostelsData = [
    {
        id: 1,
        name: "Vithumauli Nivas",
        location: "Near College Gate",
        price: 3000,
        distance: "0.5 km",
        features: ["WiFi", "AC", "Parking", "Security"],
        contact: "+91 9876543210",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
        mapUrl: ""
    },
    {
        id: 2,
        name: "Swami Samarth Bulding",
        location: "College Road",
        price: 3500,
        distance: "0.8 km",
        features: ["WiFi", "Laundry", "Study Room"],
        contact: "+91 9876543211",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
        mapUrl: ""
    },
    {
        id: 3,
        name: "Patil Rooms",
        location: "Behind College",
        price: 2500,
        distance: "1.2 km",
        features: ["WiFi", "AC", "Gym", "Cafeteria"],
        contact: "+91 9876543212",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
        mapUrl: ""
    },
    {
        id: 4,
        name: "Shivkrupa Hostel",
        location: "Main Street",
        price: 1700,
        distance: "1.5 km",
        features: ["WiFi", "Parking", "Common Room"],
        contact: "+91 9876543213",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop",
        mapUrl: ""
    },
    {
        id: 5,
        name: "Gurumauli",
        location: "College Area",
        price: 4500,
        distance: "0.3 km",
        features: ["WiFi", "AC", "Security", "Laundry"],
        contact: "+91 9876543214",
        image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop",
        mapUrl: ""
    },
    {
        id: 6,
        name: "Samarth PG Rooms",
        location: "Near Bus Stop",
        price: 4500,
        distance: "2.0 km",
        features: ["WiFi", "Common Kitchen"],
        contact: "+91 9876543215",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=600&fit=crop",
        mapUrl: ""
    }
];

const messData = [
    {
        id: 1,
        name: "Gurav Mess",
        foodType: "both",
        monthlyRate: 2500,
        location: "College Road",
        features: ["Fresh Food", "Hygienic", "Timely Service"],
        contact: "+91 9876543220",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
        mapUrl: ""
    },
    {
        id: 2,
        name: "Mahalaxmi Mess",
        foodType: "veg",
        monthlyRate: 2000,
        location: "Near College Gate",
        features: ["Pure Vegetarian", "Organic", "Home-style"],
        contact: "+91 9876543221",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
        mapUrl: ""
    },
    {
        id: 3,
        name: "Govind Mess",
        foodType: "non-veg",
        monthlyRate: 3500,
        location: "Main Street",
        features: ["Non-Veg Special", "Spicy Food", "Evening Snacks"],
        contact: "+91 9876543222",
        image: "https://images.unsplash.com/photo-1504674900247-0877df55cbfc?w=800&h=600&fit=crop",
        mapUrl: ""
    },
    {
        id: 4,
        name: "Saikrupa Mess",
        foodType: "veg",
        monthlyRate: 3000,
        location: "Behind College",
        features: ["Healthy Options", "Diet Food", "Fresh Vegetables"],
        contact: "+91 9876543223",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop",
        mapUrl: ""
    },
    {
        id: 5,
        name: "Family Mess",
        foodType: "both",
        monthlyRate: 2800,
        location: "College Area",
        features: ["Family Style", "Comfortable", "Flexible Timings"],
        contact: "+91 9876543224",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop",
        mapUrl: ""
    },
    {
        id: 6,
        name: "Nikam Mess",
        foodType: "both",
        monthlyRate: 1800,
        location: "Near Bus Stop",
        features: ["Quick Service", "Affordable", "Student Friendly"],
        contact: "+91 9876543225",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
        mapUrl: ""
    }
];

// ===== DOM ELEMENTS =====
let currentPage = 'home';
let currentUser = null;
const API_BASE_URL = 'http://localhost:5000';

// Hardcoded valid users
const VALID_USERS = [
    { email: 'student@gmail.com', password: '123456', name: 'Student' },
    { email: 'utkarsh@gmail.com', password: '12345678', name: 'Utkarsh' },
    { email: 'sk@gmail.com', password: 'pass1234', name: 'SK' },
    { email: 'parag@gmail.com', password: '654321', name: 'Parag' }
];

// Check if user is logged in on page load
function checkAuthStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateNavAfterLogin();
        showPage('home');
    } else {
        showPage('login');
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    initializeApp();
    setupEventListeners();
    setupLoginForm();
    setupRegisterForm();
    loadHostels();
    loadMess();
});

// ===== APP INITIALIZATION =====
function initializeApp() {
    console.log('CampusNest Hub initialized successfully!');
    
    // Set active navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });
    
    // Mobile menu toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
}

// ===== PAGE NAVIGATION =====
function showPage(pageName) {
    // Protect pages that require login
    const protectedPages = ['home', 'hostels', 'mess', 'contact'];
    if (protectedPages.includes(pageName)) {
        const savedUser = localStorage.getItem('currentUser');
        if (!savedUser && !currentUser) {
            pageName = 'login';
        }
    }

    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageName;
        
        // Update navigation
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageName) {
                link.classList.add('active');
            }
        });
        
        // Close mobile menu if open
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        if (navMenu && navToggle) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
        
        // Add page-specific functionality
        if (pageName === 'hostels') {
            setupHostelFilters();
        } else if (pageName === 'mess') {
            setupMessFilters();
        }
    }
}

// ===== HOSTEL FUNCTIONALITY =====
function loadHostels() {
    const hostelsGrid = document.getElementById('hostels-grid');
    if (!hostelsGrid) return;
    
    hostelsGrid.innerHTML = '';
    
    hostelsData.forEach(hostel => {
        const hostelCard = createHostelCard(hostel);
        hostelsGrid.appendChild(hostelCard);
    });
}

function createHostelCard(hostel) {
    const card = document.createElement('div');
    card.className = 'hostel-card';
    const hasImage = hostel.image && !hostel.image.includes('🏠');
    const savedMapUrl = getSavedMapUrl(hostel.name, 'hostel') || hostel.mapUrl;
    card.innerHTML = `
        <div class="card-image ${hasImage ? 'has-image' : ''}">
            ${hasImage ? `<img src="${hostel.image}" alt="${hostel.name}" onerror="this.parentElement.classList.remove('has-image')">` : ''}
            <i class="fas fa-home"></i>
        </div>
        <div class="card-content">
            <h3 class="card-title">${hostel.name}</h3>
            <p class="card-subtitle">${hostel.location}</p>
            <div class="card-details">
                <span class="price">₹${hostel.price.toLocaleString()}/month</span>
                <span class="distance">${hostel.distance}</span>
            </div>
            ${hostel.contact ? `
            <div class="contact-info" style="margin: 10px 0; display: flex; align-items: center; gap: 8px;">
                <i class="fas fa-phone" style="color: #4CAF50;"></i>
                <span style="font-size: 14px; color: #333;">${hostel.contact}</span>
            </div>
            ` : ''}
            <div class="card-location">
                ${savedMapUrl ? `
                    <a class="btn-view" href="${savedMapUrl}" target="_blank" rel="noopener"> 
                        <i class="fas fa-map-marked-alt"></i> Open in Maps
                    </a>
                ` : `
                    <button class="btn-view" onclick="promptAndSaveMapUrl('${hostel.name}', 'hostel')">
                        <i class="fas fa-map-marker-alt"></i> Add Map Link
                    </button>
                `}
            </div>
            <div class="card-features">
                ${hostel.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
            </div>
            <div class="card-actions">
                <button class="btn-message" onclick="messageOwner('${hostel.name}')">
                    <i class="fas fa-comment"></i>
                    Message Owner
                </button>
                <button class="btn-view" onclick="viewDetails('${hostel.name}')">
                    <i class="fas fa-eye"></i>
                    View Details
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function setupHostelFilters() {
    const priceFilter = document.getElementById('price-filter');
    const distanceFilter = document.getElementById('distance-filter');
    
    if (priceFilter) {
        priceFilter.addEventListener('change', filterHostels);
    }
    
    if (distanceFilter) {
        distanceFilter.addEventListener('change', filterHostels);
    }
}

function filterHostels() {
    const priceFilter = document.getElementById('price-filter');
    const distanceFilter = document.getElementById('distance-filter');
    const hostelsGrid = document.getElementById('hostels-grid');
    
    if (!hostelsGrid) return;
    
    let filteredHostels = [...hostelsData];
    
    // Filter by price
    if (priceFilter && priceFilter.value !== 'all') {
        const priceRange = priceFilter.value;
        filteredHostels = filteredHostels.filter(hostel => {
            switch(priceRange) {
                case '0-5000':
                    return hostel.price <= 5000;
                case '5000-10000':
                    return hostel.price > 5000 && hostel.price <= 10000;
                case '10000+':
                    return hostel.price > 10000;
                default:
                    return true;
            }
        });
    }
    
    // Filter by distance
    if (distanceFilter && distanceFilter.value !== 'all') {
        const distanceRange = distanceFilter.value;
        filteredHostels = filteredHostels.filter(hostel => {
            const distance = parseFloat(hostel.distance);
            switch(distanceRange) {
                case '0-1':
                    return distance <= 1;
                case '1-2':
                    return distance > 1 && distance <= 2;
                case '2+':
                    return distance > 2;
                default:
                    return true;
            }
        });
    }
    
    // Update display
    hostelsGrid.innerHTML = '';
    filteredHostels.forEach(hostel => {
        const hostelCard = createHostelCard(hostel);
        hostelsGrid.appendChild(hostelCard);
    });
}

// ===== MESS FUNCTIONALITY =====
function loadMess() {
    const messGrid = document.getElementById('mess-grid');
    if (!messGrid) return;
    
    messGrid.innerHTML = '';
    
    messData.forEach(mess => {
        const messCard = createMessCard(mess);
        messGrid.appendChild(messCard);
    });
}

function createMessCard(mess) {
    const card = document.createElement('div');
    card.className = 'mess-card';
    const hasImage = mess.image && !mess.image.includes('🍽️');
    const savedMapUrl = getSavedMapUrl(mess.name, 'mess') || mess.mapUrl;
    card.innerHTML = `
        <div class="card-image ${hasImage ? 'has-image' : ''}">
            ${hasImage ? `<img src="${mess.image}" alt="${mess.name}" onerror="this.parentElement.classList.remove('has-image')">` : ''}
            <i class="fas fa-utensils"></i>
        </div>
        <div class="card-content">
            <h3 class="card-title">${mess.name}</h3>
            <p class="card-subtitle">${mess.location}</p>
            <span class="food-type ${mess.foodType}">${mess.foodType.toUpperCase()}</span>
            <div class="monthly-rate">₹${mess.monthlyRate.toLocaleString()}/month</div>
            ${mess.contact ? `
            <div class="contact-info" style="margin: 10px 0; display: flex; align-items: center; gap: 8px;">
                <i class="fas fa-phone" style="color: #4CAF50;"></i>
                <span style="font-size: 14px; color: #333;">${mess.contact}</span>
            </div>
            ` : ''}
            <div class="card-location">
                ${savedMapUrl ? `
                    <a class="btn-view" href="${savedMapUrl}" target="_blank" rel="noopener">
                        <i class="fas fa-map-marked-alt"></i> Open in Maps
                    </a>
                ` : `
                    <button class="btn-view" onclick="promptAndSaveMapUrl('${mess.name}', 'mess')">
                        <i class="fas fa-map-marker-alt"></i> Add Map Link
                    </button>
                `}
            </div>
            <div class="card-features">
                ${mess.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
            </div>
            <div class="card-actions">
                <button class="btn-message" onclick="messageOwner('${mess.name}')">
                    <i class="fas fa-comment"></i>
                    Message Owner
                </button>
                <button class="btn-view" onclick="viewDetails('${mess.name}')">
                    <i class="fas fa-eye"></i>
                    View Details
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function setupMessFilters() {
    const foodTypeFilter = document.getElementById('food-type-filter');
    const rateFilter = document.getElementById('rate-filter');
    
    if (foodTypeFilter) {
        foodTypeFilter.addEventListener('change', filterMess);
    }
    
    if (rateFilter) {
        rateFilter.addEventListener('change', filterMess);
    }
}

function filterMess() {
    const foodTypeFilter = document.getElementById('food-type-filter');
    const rateFilter = document.getElementById('rate-filter');
    const messGrid = document.getElementById('mess-grid');
    
    if (!messGrid) return;
    
    let filteredMess = [...messData];
    
    // Filter by food type
    if (foodTypeFilter && foodTypeFilter.value !== 'all') {
        const foodType = foodTypeFilter.value;
        filteredMess = filteredMess.filter(mess => {
            if (foodType === 'both') {
                return mess.foodType === 'both';
            }
            return mess.foodType === foodType;
        });
    }
    
    // Filter by rate
    if (rateFilter && rateFilter.value !== 'all') {
        const rateRange = rateFilter.value;
        filteredMess = filteredMess.filter(mess => {
            switch(rateRange) {
                case '0-2000':
                    return mess.monthlyRate <= 2000;
                case '2000-4000':
                    return mess.monthlyRate > 2000 && mess.monthlyRate <= 4000;
                case '4000+':
                    return mess.monthlyRate > 4000;
                default:
                    return true;
            }
        });
    }
    
    // Update display
    messGrid.innerHTML = '';
    filteredMess.forEach(mess => {
        const messCard = createMessCard(mess);
        messGrid.appendChild(messCard);
    });
}

// ===== MESSAGE FUNCTIONALITY =====
function messageOwner(propertyName) {
    // Show contact page
    showPage('contact');
    
    // Add a message to chat
    setTimeout(() => {
        addMessageToChat(`Hi! I'm interested in ${propertyName}. Can you please provide more details?`, 'sent');
    }, 500);
}

function sendMessage() {
    const messageInput = document.getElementById('message-input');
    const message = messageInput.value.trim();
    
    if (message === '') {
        alert('Please enter a message!');
        return;
    }
    
    // Add message to chat
    addMessageToChat(message, 'sent');
    
    // Clear input
    messageInput.value = '';
    
    // Show success modal
    setTimeout(() => {
        showSuccessModal();
    }, 1000);
    
    // Simulate response
    setTimeout(() => {
        addMessageToChat('Thank you for your message! I will get back to you soon with more details.', 'received');
    }, 2000);
}

function addMessageToChat(message, type) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const now = new Date();
    const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
            <span class="message-time">${timeString}</span>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    if (modal) {
        modal.style.display = 'block';
        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('success-modal');
    if (modal) {
        modal.style.display = 'none';
        // Restore body scroll
        document.body.style.overflow = 'auto';
    }
}

// ===== UTILITY FUNCTIONS =====
function viewDetails(propertyName) {
    // Try to find in hostels first
    let property = hostelsData.find(h => h.name === propertyName);
    let isHostel = true;
    
    // If not found, try mess
    if (!property) {
        property = messData.find(m => m.name === propertyName);
        isHostel = false;
    }
    
    if (!property) {
        alert(`Property "${propertyName}" not found.`);
        return;
    }
    
    // Get modal elements
    const modal = document.getElementById('details-modal');
    const title = document.getElementById('details-title');
    const body = document.getElementById('details-body');
    
    if (!modal || !title || !body) {
        alert(`Viewing details for ${propertyName}...\n\nThis feature will show detailed information about the property including photos, amenities, and contact details.`);
        return;
    }
    
    // Set title
    title.textContent = property.name;
    
    // Build details HTML
    let detailsHTML = '';
    
    // Image
    if (property.image) {
        detailsHTML += `
            <img src="${property.image}" alt="${property.name}">
        `;
    }
    
    // Basic Information
    detailsHTML += `
        <div class="details-section">
            <h4>
                <i class="fas fa-info-circle"></i> Basic Information
            </h4>
            <div class="info-grid">
    `;
    
    if (isHostel) {
        detailsHTML += `
            <div class="info-card">
                <strong><i class="fas fa-rupee-sign"></i> Monthly Rent</strong>
                <p style="color: #27ae60; font-size: 1.3rem; font-weight: 600;">₹${property.price.toLocaleString()}/month</p>
            </div>
        `;
    } else {
        detailsHTML += `
            <div class="info-card">
                <strong><i class="fas fa-rupee-sign"></i> Monthly Rate</strong>
                <p style="color: #27ae60; font-size: 1.3rem; font-weight: 600;">₹${property.monthlyRate.toLocaleString()}/month</p>
            </div>
        `;
    }
    
    detailsHTML += `
            <div class="info-card">
                <strong><i class="fas fa-map-marker-alt"></i> Location</strong>
                <p>${property.location}</p>
            </div>
    `;
    
    if (isHostel) {
        detailsHTML += `
            <div class="info-card">
                <strong><i class="fas fa-route"></i> Distance</strong>
                <p>${property.distance}</p>
            </div>
        `;
    } else {
        const foodTypeLabels = {
            'veg': 'Vegetarian',
            'non-veg': 'Non-Vegetarian',
            'both': 'Both Veg & Non-Veg'
        };
        detailsHTML += `
            <div class="info-card">
                <strong><i class="fas fa-utensils"></i> Food Type</strong>
                <p>${foodTypeLabels[property.foodType] || property.foodType.toUpperCase()}</p>
            </div>
        `;
    }
    
    detailsHTML += `
            </div>
        </div>
    `;
    
    // Contact Information - Make it prominent
    if (property.contact) {
        detailsHTML += `
            <div class="details-section">
                <h4>
                    <i class="fas fa-phone"></i> Contact Information
                </h4>
                <div class="contact-section">
                    <div class="contact-header">
                        <i class="fas fa-phone"></i>
                        <strong>Owner Contact Number</strong>
                    </div>
                    <div class="contact-number">
                        <a href="tel:${property.contact.replace(/\s/g, '')}">
                            ${property.contact}
                        </a>
                    </div>
                    <p style="margin-top: 12px; color: #64748b; font-size: 0.9rem;">
                        <i class="fas fa-info-circle"></i> Click the number to call directly
                    </p>
                </div>
            </div>
        `;
    }
    
    // Features/Amenities
    if (property.features && property.features.length > 0) {
        detailsHTML += `
            <div class="details-section">
                <h4>
                    <i class="fas fa-star"></i> ${isHostel ? 'Amenities' : 'Features'}
                </h4>
                <div class="features-list">
        `;
        
        property.features.forEach(feature => {
            detailsHTML += `
                <span class="feature-badge">
                    <i class="fas fa-check-circle"></i> ${feature}
                </span>
            `;
        });
        
        detailsHTML += `
                </div>
            </div>
        `;
    }
    
    // Map Link if available
    const savedMapUrl = getSavedMapUrl(property.name, isHostel ? 'hostel' : 'mess');
    if (savedMapUrl) {
        detailsHTML += `
            <div class="details-section">
                <a href="${savedMapUrl}" target="_blank" rel="noopener" class="map-link">
                    <i class="fas fa-map-marked-alt"></i> View on Google Maps
                </a>
            </div>
        `;
    }
    
    // Set body content
    body.innerHTML = detailsHTML;
    
    // Show modal
    modal.style.display = 'block';
    
    // Scroll to top of modal body
    body.scrollTop = 0;
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

function closeDetailsModal() {
    const modal = document.getElementById('details-modal');
    if (modal) {
        modal.style.display = 'none';
        // Restore body scroll
        document.body.style.overflow = 'auto';
    }
}

function setupEventListeners() {
    // Message input enter key
    const messageInput = document.getElementById('message-input');
    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Modal close on outside click
    const successModal = document.getElementById('success-modal');
    if (successModal) {
        window.addEventListener('click', function(e) {
            if (e.target === successModal) {
                closeModal();
            }
        });
    }
    
    // Details modal close on outside click
    const detailsModal = document.getElementById('details-modal');
    if (detailsModal) {
        window.addEventListener('click', function(e) {
            if (e.target === detailsModal) {
                closeDetailsModal();
            }
        });
    }
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== SEARCH FUNCTIONALITY =====
function searchHostels(query) {
    const filteredHostels = hostelsData.filter(hostel => 
        hostel.name.toLowerCase().includes(query.toLowerCase()) ||
        hostel.location.toLowerCase().includes(query.toLowerCase())
    );
    
    const hostelsGrid = document.getElementById('hostels-grid');
    if (!hostelsGrid) return;
    
    hostelsGrid.innerHTML = '';
    filteredHostels.forEach(hostel => {
        const hostelCard = createHostelCard(hostel);
        hostelsGrid.appendChild(hostelCard);
    });
}

function searchMess(query) {
    const filteredMess = messData.filter(mess => 
        mess.name.toLowerCase().includes(query.toLowerCase()) ||
        mess.location.toLowerCase().includes(query.toLowerCase())
    );
    
    const messGrid = document.getElementById('mess-grid');
    if (!messGrid) return;
    
    messGrid.innerHTML = '';
    filteredMess.forEach(mess => {
        const messCard = createMessCard(mess);
        messGrid.appendChild(messCard);
    });
}

// ===== ANIMATION HELPERS =====
function animateCard(card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.5s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
}

// ===== RESPONSIVE HELPERS =====
function handleResize() {
    // Close mobile menu on resize
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    
    if (window.innerWidth > 768) {
        if (navMenu) navMenu.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
    }
}

// ===== EVENT LISTENERS =====
window.addEventListener('resize', handleResize);

// ===== MAP LINK HELPERS =====
function getMapStorageKey(name, type) {
    return `mapUrl:${type}:${name}`;
}

function getSavedMapUrl(name, type) {
    try {
        return localStorage.getItem(getMapStorageKey(name, type)) || '';
    } catch (_) {
        return '';
    }
}

function saveMapUrl(name, type, url) {
    try {
        if (url && /^https?:\/\//i.test(url)) {
            localStorage.setItem(getMapStorageKey(name, type), url);
        }
    } catch (_) {
        // ignore storage errors
    }
}

function promptAndSaveMapUrl(name, type) {
    const url = prompt(`Paste Google Maps link for ${name}:`);
    if (!url) return;
    saveMapUrl(name, type, url.trim());
    if (type === 'hostel') {
        loadHostels();
    } else if (type === 'mess') {
        loadMess();
    }
}

// ===== LOGIN FUNCTIONALITY =====
function setupLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            await handleLogin();
        });
    }
}

async function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const errorDiv = document.getElementById('login-error');
    const successDiv = document.getElementById('login-success');
    
    // Hide previous messages
    if (errorDiv) errorDiv.classList.add('hidden');
    if (successDiv) successDiv.classList.add('hidden');

    // Check hardcoded credentials first
    const matchedUser = VALID_USERS.find(u => u.email === email && u.password === password);
    if (matchedUser) {
        currentUser = {
            id: matchedUser.email,
            name: matchedUser.name,
            email: matchedUser.email,
            role: 'student'
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        if (successDiv) {
            successDiv.textContent = `Welcome back, ${matchedUser.name}!`;
            successDiv.classList.remove('hidden');
        }
        updateNavAfterLogin();
        setTimeout(() => {
            showPage('home');
            if (successDiv) successDiv.classList.add('hidden');
        }, 1200);
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Login successful
            currentUser = {
                id: data.user_id,
                name: data.name,
                email: data.email,
                role: data.role
            };
            
            // Save to localStorage
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            // Show success message
            if (successDiv) {
                successDiv.textContent = `Welcome back, ${data.name}!`;
                successDiv.classList.remove('hidden');
            }
            
            // Update navigation
            updateNavAfterLogin();
            
            // Redirect to home after a short delay
            setTimeout(() => {
                showPage('home');
                if (successDiv) successDiv.classList.add('hidden');
            }, 1500);
        } else {
            // Login failed
            if (errorDiv) {
                errorDiv.textContent = data.error || 'Login failed. Please try again.';
                errorDiv.classList.remove('hidden');
            }
        }
    } catch (error) {
        console.error('Login error:', error);
        if (errorDiv) {
            errorDiv.textContent = 'Invalid email or password. Please try again.';
            errorDiv.classList.remove('hidden');
        }
    }
}

function setupRegisterForm() {
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            await handleRegister();
        });
    }
}

async function handleRegister() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const role = document.getElementById('register-role').value;
    const errorDiv = document.getElementById('register-error');
    
    if (errorDiv) errorDiv.classList.add('hidden');
    
    try {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password, role })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Registration successful
            alert('Registration successful! Please login with your credentials.');
            closeRegisterModal();
            showPage('login');
            // Pre-fill email in login form
            document.getElementById('login-email').value = email;
        } else {
            // Registration failed
            if (errorDiv) {
                errorDiv.textContent = data.error || 'Registration failed. Please try again.';
                errorDiv.classList.remove('hidden');
            }
        }
    } catch (error) {
        console.error('Registration error:', error);
        if (errorDiv) {
            errorDiv.textContent = 'Unable to connect to server. Please check if the backend is running.';
            errorDiv.classList.remove('hidden');
        }
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateNavAfterLogout();
    showPage('login');
    alert('You have been logged out successfully.');
}

function updateNavAfterLogin() {
    const loginNav = document.getElementById('login-nav-link');
    const logoutNav = document.getElementById('logout-nav-link');
    
    if (loginNav) loginNav.classList.add('hidden');
    if (logoutNav) {
        logoutNav.classList.remove('hidden');
        logoutNav.innerHTML = `<i class="fas fa-sign-out-alt"></i> Logout (${currentUser ? currentUser.name : ''})`;
    }
}

function updateNavAfterLogout() {
    const loginNav = document.getElementById('login-nav-link');
    const logoutNav = document.getElementById('logout-nav-link');
    
    if (loginNav) loginNav.classList.remove('hidden');
    if (logoutNav) logoutNav.classList.add('hidden');
}

function showRegister() {
    const modal = document.getElementById('register-modal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeRegisterModal() {
    const modal = document.getElementById('register-modal');
    if (modal) {
        modal.style.display = 'none';
        // Reset form
        const form = document.getElementById('register-form');
        if (form) form.reset();
        const errorDiv = document.getElementById('register-error');
        if (errorDiv) errorDiv.classList.add('hidden');
    }
}

function togglePassword() {
    const passwordInput = document.getElementById('login-password');
    const toggleIcon = document.getElementById('toggle-password-icon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Close register modal when clicking outside
window.addEventListener('click', function(e) {
    const registerModal = document.getElementById('register-modal');
    if (e.target === registerModal) {
        closeRegisterModal();
    }
});

// ===== EXPORT FOR TESTING =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showPage,
        sendMessage,
        messageOwner,
        loadHostels,
        loadMess,
        handleLogin,
        handleRegister,
        logout
    };
}
