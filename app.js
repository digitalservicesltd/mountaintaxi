// ===== MCLEODGANJ TAXI UNION PORTAL - APP.JS =====

// --- Dummy Data ---
const routes = [
  { pickup: "McLeodganj", destination: "Dharamshala", distance: "10 km", price: 300, estimated_time: "20 min", vehicle_type: "Sedan" },
  { pickup: "McLeodganj", destination: "Kangra Airport", distance: "18 km", price: 1200, estimated_time: "45 min", vehicle_type: "Sedan / SUV" },
  { pickup: "McLeodganj", destination: "Triund Base", distance: "7 km", price: 800, estimated_time: "25 min", vehicle_type: "SUV" },
  { pickup: "McLeodganj", destination: "Bir Billing", distance: "70 km", price: 2500, estimated_time: "3 hours", vehicle_type: "SUV" }
];

const drivers = [
  { name: "Rajesh Kumar", phone: "9876543210", taxi_number: "HP39A2456", car_model: "Swift Dzire", license_number: "HPDL12345", experience_years: 8, languages: ["Hindi", "English"], availability: "Available" },
  { name: "Suresh Thakur", phone: "9812345678", taxi_number: "HP39B1122", car_model: "Toyota Innova", license_number: "HPDL77890", experience_years: 12, languages: ["Hindi", "English", "Punjabi"], availability: "Busy" },
  { name: "Amit Rana", phone: "9823456781", taxi_number: "HP39C3344", car_model: "Hyundai Xcent", license_number: "HPDL45678", experience_years: 6, languages: ["Hindi", "English"], availability: "Available" }
];

// --- Navigation ---
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
  });

  // Show target page
  const targetPage = document.getElementById(`page-${page}`);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // Update nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-page') === page) {
      link.classList.add('active');
    }
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Re-trigger animations
  setTimeout(() => {
    observeAnimations();
  }, 100);
}

// --- Navbar Scroll Effect ---
function handleNavScroll() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavScroll);

// --- Mobile Navigation ---
function toggleMobileNav() {
  const mobileNav = document.getElementById('mobileNav');
  mobileNav.classList.toggle('active');
}

// --- Hero Booking Form ---
function handleHeroBooking(event) {
  event.preventDefault();
  const pickup = document.getElementById('heroPickup').value;
  const destination = document.getElementById('heroDestination').value;
  const date = document.getElementById('heroDate').value;

  if (!pickup || !destination || !date) {
    showToast('⚠️ Please fill all required fields');
    return;
  }

  // Find matching route for fare
  const route = routes.find(r => r.destination === destination);

  const bookingId = 'BK' + String(Math.floor(Math.random() * 9000) + 1000);
  const assignedDriver = drivers.find(d => d.availability === 'Available') || drivers[0];

  document.getElementById('modalText').innerHTML = `
    <strong>Booking ID:</strong> ${bookingId}<br>
    <strong>Route:</strong> ${pickup} → ${destination}<br>
    <strong>Date:</strong> ${formatDate(date)}<br>
    <strong>Driver:</strong> ${assignedDriver.name}<br>
    <strong>Vehicle:</strong> ${assignedDriver.car_model}<br>
    <strong>Fare:</strong> ${route ? '₹' + route.price.toLocaleString() : 'To be confirmed'}
  `;

  openModal();
  event.target.reset();
  setMinDate();
}

// --- Booking Page Form ---
function handleBooking(event) {
  event.preventDefault();

  const pickup = document.getElementById('bookPickup').value;
  const destination = document.getElementById('bookDestination').value;
  const date = document.getElementById('bookDate').value;
  const time = document.getElementById('bookTime').value;
  const phone = document.getElementById('bookPhone').value;

  if (!pickup || !destination || !date || !time || !phone) {
    showToast('⚠️ Please fill all required fields');
    return;
  }

  const route = routes.find(r => r.destination === destination);
  const bookingId = 'BK' + String(Math.floor(Math.random() * 9000) + 1000);
  const assignedDriver = drivers.find(d => d.availability === 'Available') || drivers[0];

  document.getElementById('modalText').innerHTML = `
    <strong>Booking ID:</strong> ${bookingId}<br>
    <strong>Route:</strong> ${pickup} → ${destination}<br>
    <strong>Date:</strong> ${formatDate(date)} at ${formatTime(time)}<br>
    <strong>Phone:</strong> ${phone}<br>
    <strong>Driver:</strong> ${assignedDriver.name}<br>
    <strong>Vehicle:</strong> ${assignedDriver.car_model}<br>
    <strong>Fare:</strong> ${route ? '₹' + route.price.toLocaleString() : 'To be confirmed'}
  `;

  openModal();
  event.target.reset();
  setMinDate();

  // Hide fare card
  document.getElementById('fareCard').classList.remove('visible');
}

// --- Check Fare ---
function checkFare() {
  const pickup = document.getElementById('bookPickup').value;
  const destination = document.getElementById('bookDestination').value;

  if (!pickup || !destination) {
    showToast('⚠️ Please select pickup & destination first');
    return;
  }

  const route = routes.find(r => r.destination === destination);
  const fareCard = document.getElementById('fareCard');
  const fareDetails = document.getElementById('fareDetails');

  if (route) {
    fareDetails.innerHTML = `
      <div class="fare-detail">
        <span class="fare-detail-label">From</span>
        <span class="fare-detail-value">${pickup}</span>
      </div>
      <div class="fare-detail">
        <span class="fare-detail-label">To</span>
        <span class="fare-detail-value">${route.destination}</span>
      </div>
      <div class="fare-detail">
        <span class="fare-detail-label">Distance</span>
        <span class="fare-detail-value">${route.distance}</span>
      </div>
      <div class="fare-detail">
        <span class="fare-detail-label">Est. Time</span>
        <span class="fare-detail-value">${route.estimated_time}</span>
      </div>
      <div class="fare-detail">
        <span class="fare-detail-label">Vehicle</span>
        <span class="fare-detail-value">${route.vehicle_type}</span>
      </div>
      <div class="fare-total">
        <span class="fare-total-label">Total Fare</span>
        <span class="fare-total-value">₹${route.price.toLocaleString()}</span>
      </div>
    `;
    fareCard.classList.add('visible');
    showToast('✅ Fare calculated successfully!');
  } else {
    fareDetails.innerHTML = `
      <div class="fare-detail">
        <span class="fare-detail-label">Route</span>
        <span class="fare-detail-value">${pickup} → ${destination}</span>
      </div>
      <div class="fare-total">
        <span class="fare-total-label">Estimated Fare</span>
        <span class="fare-total-value">Contact Union</span>
      </div>
    `;
    fareCard.classList.add('visible');
    showToast('ℹ️ Custom route — contact union for exact fare');
  }
}

// --- Modal ---
function openModal() {
  document.getElementById('bookingModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('bookingModal').classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on overlay click
document.getElementById('bookingModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// --- Toast Notification ---
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// --- Helper Functions ---
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

function formatTime(timeStr) {
  const [hours, minutes] = timeStr.split(':');
  const h = parseInt(hours);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${minutes} ${ampm}`;
}

function setMinDate() {
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.setAttribute('min', today);
    if (!input.value) {
      input.value = today;
    }
  });
}

// --- Scroll Animations (Intersection Observer) ---
function observeAnimations() {
  const elements = document.querySelectorAll('.animate-in');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Staggered animation
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => {
    if (!el.classList.contains('visible')) {
      observer.observe(el);
    }
  });
}

// --- Counter Animation for Admin Stats ---
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'));
    let current = 0;
    const increment = target / 30;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = Math.ceil(current);
      }
    }, 40);
  });
}

// --- Keyboard Shortcuts ---
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav.classList.contains('active')) {
      toggleMobileNav();
    }
  }
});

// --- Initialize ---
document.addEventListener('DOMContentLoaded', function() {
  setMinDate();
  observeAnimations();
  handleNavScroll();
  
  // Animate counters when admin page becomes visible
  const adminPage = document.getElementById('page-admin');
  const observer = new MutationObserver(() => {
    if (adminPage.classList.contains('active')) {
      animateCounters();
    }
  });
  observer.observe(adminPage, { attributes: true, attributeFilter: ['class'] });
});
