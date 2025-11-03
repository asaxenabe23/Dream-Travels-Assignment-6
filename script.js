// Package data array
const packages = [
    { id: 1, destination: "Paris, France", durationDays: 5, basePrice: 1200, season: "spring" },
    { id: 2, destination: "Bali, Indonesia", durationDays: 7, basePrice: 1500, season: "summer" },
    { id: 3, destination: "Dubai, UAE", durationDays: 4, basePrice: 1000, season: "winter" },
    { id: 4, destination: "Zurich, Switzerland", durationDays: 5, basePrice: 2000, season: "winter" },
    { id: 5, destination: "Rome, Italy", durationDays: 4, basePrice: 1000, season: "spring" },
    { id: 6, destination: "Barcelona, Spain", durationDays: 7, basePrice: 1200, season: "summer" }
];

// Gallery images data
const galleryImages = [
    { thumb: "EiffelTower.jpg", large: "EiffelTower.jpg", alt: "Eiffel Tower in Paris", title: "Paris, France", caption: "Paris, France" },
    { thumb: "Bali.jpeg", large: "Bali.jpeg", alt: "Beach in Bali", title: "Bali, Indonesia", caption: "Bali, Indonesia" },
    { thumb: "Dubai.jpg", large: "Dubai.jpg", alt: "Burj Khalifa in Dubai", title: "Dubai, UAE", caption: "Dubai, UAE" },
    { thumb: "Zurich.jpg", large: "Zurich.jpg", alt: "Zurich cityscape", title: "Zurich, Switzerland", caption: "Zurich, Switzerland" },
    { thumb: "Rome.jpg", large: "Rome.jpg", alt: "Colosseum in Rome", title: "Rome, Italy", caption: "Rome, Italy" },
    { thumb: "Barcelona.png", large: "Barcelona.png", alt: "Barcelona architecture", title: "Barcelona, Spain", caption: "Barcelona, Spain" }
];

// Calculate final price with seasonal adjustments
function calculateFinalPrice(basePrice, season, durationDays) {
    let finalPrice = basePrice;
    let multiplier = 1;

    // Seasonal pricing using switch
    switch(season) {
        case "summer":
            multiplier = 1.3; // 30% increase
            break;
        case "winter":
            multiplier = 1.2; // 20% increase
            break;
        case "spring":
            multiplier = 1.1; // 10% increase
            break;
        case "fall":
            multiplier = 1.05; // 5% increase
            break;
        default:
            multiplier = 1;
    }

    finalPrice = basePrice * multiplier;

    // Weekend surcharge (if duration includes weekend)
    if (durationDays >= 2) {
        finalPrice += 100; // Add $100 for weekend
    }

    return Math.round(finalPrice);
}

// Render packages table
function renderPackagesTable() {
    const tableBody = document.querySelector('#packages-table tbody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    for (let i = 0; i < packages.length; i++) {
        const pkg = packages[i];
        const finalPrice = calculateFinalPrice(pkg.basePrice, pkg.season, pkg.durationDays);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${pkg.destination}</td>
            <td>${pkg.durationDays} Days</td>
            <td>$${pkg.basePrice}</td>
            <td>${pkg.season.charAt(0).toUpperCase() + pkg.season.slice(1)}</td>
            <td>$${finalPrice}</td>
        `;
        tableBody.appendChild(row);
    }
}

// Form validation
function validateForm() {
    const name = document.querySelector('input[name="name"]');
    const email = document.querySelector('input[name="email"]');
    const startDate = document.querySelector('input[name="start-date"]');
    const endDate = document.querySelector('input[name="end-date"]');
    const packageSelect = document.querySelector('select[name="package"]');
    const submitBtn = document.querySelector('button[type="submit"]');

    if (!name || !email || !startDate || !endDate || !packageSelect || !submitBtn) return;

    function checkValidity() {
        const isValid = name.value.trim() !== '' &&
                       email.value.trim() !== '' &&
                       email.value.includes('@') &&
                       startDate.value !== '' &&
                       endDate.value !== '' &&
                       packageSelect.value !== '' &&
                       new Date(endDate.value) > new Date(startDate.value);

        submitBtn.disabled = !isValid;
        submitBtn.style.opacity = isValid ? '1' : '0.5';
        submitBtn.style.cursor = isValid ? 'pointer' : 'not-allowed';
    }

    name.addEventListener('input', checkValidity);
    email.addEventListener('input', checkValidity);
    startDate.addEventListener('change', () => {
        checkValidity();
        calculateBookingPrice();
    });
    endDate.addEventListener('change', () => {
        checkValidity();
        calculateBookingPrice();
    });
    packageSelect.addEventListener('change', () => {
        checkValidity();
        calculateBookingPrice();
    });

    checkValidity();
}

// Calculate booking price with estimator
function calculateBookingPrice() {
    const startDate = document.querySelector('input[name="start-date"]');
    const endDate = document.querySelector('input[name="end-date"]');
    const packageSelect = document.querySelector('select[name="package"]');
    const guestsInput = document.querySelector('input[name="guests"]');
    const promoInput = document.querySelector('input[name="promo"]');
    const priceDisplay = document.querySelector('#estimated-price');

    if (!startDate || !endDate || !packageSelect || !priceDisplay) return;

    const start = new Date(startDate.value);
    const end = new Date(endDate.value);

    if (start >= end || !packageSelect.value) {
        priceDisplay.textContent = '$0';
        return;
    }

    // Calculate nights
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    // Find selected package
    const selectedPkg = packages.find(p => p.destination.toLowerCase().includes(packageSelect.value));
    if (!selectedPkg) {
        priceDisplay.textContent = '$0';
        return;
    }

    let totalPrice = selectedPkg.basePrice;

    // Apply nights multiplier
    if (nights !== selectedPkg.durationDays) {
        totalPrice = (selectedPkg.basePrice / selectedPkg.durationDays) * nights;
    }

    // Guests multiplier
    const guests = guestsInput ? parseInt(guestsInput.value) || 1 : 1;
    if (guests > 2) {
        totalPrice *= (1 + (guests - 2) * 0.2); // 20% per additional guest
    }

    // Promo code discount
    const promoCode = promoInput ? promoInput.value.toUpperCase() : '';
    switch(promoCode) {
        case "EARLYBIRD":
            totalPrice *= 0.9; // 10% off
            break;
        case "SUMMER2025":
            totalPrice *= 0.85; // 15% off
            break;
        case "FAMILY":
            totalPrice *= 0.88; // 12% off
            break;
    }

    priceDisplay.textContent = `$${Math.round(totalPrice)}`;
}

// Render gallery with data attributes
function renderGallery() {
    const gallerySection = document.querySelector('.gallery');
    if (!gallerySection) return;

    gallerySection.innerHTML = '';

    for (let i = 0; i < galleryImages.length; i++) {
        const img = galleryImages[i];
        const figure = document.createElement('figure');
        figure.innerHTML = `
            <img src="${img.thumb}" 
                 alt="${img.alt}" 
                 title="${img.title}"
                 data-large="${img.large}"
                 data-alt="${img.alt}"
                 data-title="${img.title}"
                 style="cursor: pointer;">
            <figcaption>${img.caption}</figcaption>
        `;
        gallerySection.appendChild(figure);

        const imgElement = figure.querySelector('img');
        imgElement.addEventListener('click', () => openModal(img));
    }
}

// Modal functionality
function createModal() {
    const modal = document.createElement('div');
    modal.id = 'image-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <img id="modal-image" src="" alt="">
            <p id="modal-caption"></p>
        </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

function openModal(imageData) {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-image');
    const modalCaption = document.getElementById('modal-caption');

    modal.style.display = 'flex';
    modalImg.src = imageData.large;
    modalImg.alt = imageData.alt;
    modalImg.title = imageData.title;
    modalCaption.textContent = imageData.caption;
}

function closeModal() {
    const modal = document.getElementById('image-modal');
    modal.style.display = 'none';
}

// Highlight active navigation
function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');

    for (let i = 0; i < navLinks.length; i++) {
        const link = navLinks[i];
        const href = link.getAttribute('href');
        
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
            link.style.backgroundColor = '#ff6b6b';
            link.style.color = 'white';
        } else {
            link.classList.remove('active');
        }
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    highlightActiveNav();
    
    // Packages page
    if (document.querySelector('#packages-table')) {
        renderPackagesTable();
    }

    // Booking page
    if (document.querySelector('form')) {
        validateForm();
        
        // Add guests and promo fields if on booking page
        const form = document.querySelector('form');
        const packageSelect = form.querySelector('select[name="package"]');
        if (packageSelect) {
            // Add guests field
            const guestsLabel = document.createElement('label');
            guestsLabel.textContent = 'Number of Guests:';
            const guestsInput = document.createElement('input');
            guestsInput.type = 'number';
            guestsInput.name = 'guests';
            guestsInput.min = '1';
            guestsInput.value = '1';
            guestsInput.required = true;

            // Add promo code field
            const promoLabel = document.createElement('label');
            promoLabel.textContent = 'Promo Code (optional):';
            const promoInput = document.createElement('input');
            promoInput.type = 'text';
            promoInput.name = 'promo';
            promoInput.placeholder = 'EARLYBIRD, SUMMER2025, FAMILY';

            // Add price display
            const priceLabel = document.createElement('label');
            priceLabel.textContent = 'Estimated Total:';
            const priceDisplay = document.createElement('div');
            priceDisplay.id = 'estimated-price';
            priceDisplay.style.fontSize = '24px';
            priceDisplay.style.fontWeight = 'bold';
            priceDisplay.style.color = '#2c3e50';
            priceDisplay.textContent = '$0';

            const submitBtn = form.querySelector('button[type="submit"]');
            form.insertBefore(guestsLabel, submitBtn);
            form.insertBefore(guestsInput, submitBtn);
            form.insertBefore(promoLabel, submitBtn);
            form.insertBefore(promoInput, submitBtn);
            form.insertBefore(priceLabel, submitBtn);
            form.insertBefore(priceDisplay, submitBtn);

            // Add event listeners
            guestsInput.addEventListener('change', calculateBookingPrice);
            promoInput.addEventListener('input', calculateBookingPrice);
        }
    }

    // Gallery page
    if (document.querySelector('.gallery')) {
        createModal();
        renderGallery();
    }
});