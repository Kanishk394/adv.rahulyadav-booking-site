// Supabase Configuration
const SUPABASE_URL = 'https://qubdnsaoyoeeherfpsuf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF1YmRuc2FveW9lZWhlcmZwc3VmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0OTE3NjQsImV4cCI6MjA3NTA2Nzc2NH0.-ZU_TXqCayvkjw4aK9afQn9ZBBxI1NR_ZMioPAe84zw';
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Admin credentials
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'rahul123';

// Check login status
document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('adminLoggedIn') === 'true') {
        showAdminPanel();
    }
});

// Handle login
document.getElementById('adminLoginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = this.querySelector('input[type="text"]').value;
    const password = this.querySelector('input[type="password"]').value;
    
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        localStorage.setItem('adminLoggedIn', 'true');
        showAdminPanel();
    } else {
        alert('Invalid credentials! Use: admin / rahul123');
    }
});

// Show admin panel
function showAdminPanel() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    loadDashboard();
    loadBookings();
    loadServices();
}

// Logout
function logout() {
    localStorage.removeItem('adminLoggedIn');
    location.reload();
}

// Load bookings
async function loadBookings() {
    const container = document.getElementById('bookingsContainer');
    container.innerHTML = '<p style="text-align: center; color: #6c757d;">Loading bookings...</p>';
    
    try {
        const { data: bookings, error } = await supabase
            .from('bookings')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Supabase Error:', error);
            container.innerHTML = `<p style="text-align: center; color: #dc3545;">Error: ${error.message}<br>Make sure the 'bookings' table exists in Supabase.</p>`;
            return;
        }
        
        if (!bookings || bookings.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #6c757d;">No bookings found. Submit a booking from the booking page to see it here.</p>';
            return;
        }
        
        displayBookings(bookings);
    } catch (error) {
        console.error('Error:', error);
        container.innerHTML = `<p style="text-align: center; color: #dc3545;">Error: ${error.message}</p>`;
    }
}

// Display bookings
function displayBookings(bookings) {
    const container = document.getElementById('bookingsContainer');
    container.innerHTML = bookings.map(booking => `
        <div class="booking-card">
            <div class="booking-header">
                <h3 style="margin: 0; color: var(--secondary-color);">${booking.name}</h3>
                <span class="status-badge status-${booking.status}">${booking.status.toUpperCase()}</span>
            </div>
            
            <div class="booking-info">
                <div class="info-item">
                    <div class="info-label">Phone</div>
                    <div class="info-value"><i class="fas fa-phone"></i> ${booking.phone}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Email</div>
                    <div class="info-value"><i class="fas fa-envelope"></i> ${booking.email || 'Not provided'}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Service</div>
                    <div class="info-value"><i class="fas fa-briefcase"></i> ${booking.service}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Preferred Date</div>
                    <div class="info-value"><i class="fas fa-calendar"></i> ${booking.preferred_date}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Booking Date</div>
                    <div class="info-value"><i class="fas fa-clock"></i> ${new Date(booking.created_at).toLocaleDateString()}</div>
                </div>
            </div>
            
            ${booking.description ? `<div style="margin-bottom: 1rem; padding: 1rem; background: #f8f9fa; border-radius: 8px;">
                <strong>Description:</strong><br>${booking.description}
            </div>` : ''}
            
            <div class="action-buttons">
                <button onclick="updateStatus(${booking.id}, 'confirmed')" class="btn btn-confirm">
                    <i class="fas fa-check"></i> Confirm
                </button>
                <button onclick="updateStatus(${booking.id}, 'cancelled')" class="btn btn-cancel">
                    <i class="fas fa-times"></i> Cancel
                </button>
                <button onclick="openEditModal(${booking.id})" class="btn btn-edit">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button onclick="deleteBooking(${booking.id})" class="btn btn-cancel">
                    <i class="fas fa-trash"></i> Delete
                </button>
                <a href="https://wa.me/91${booking.phone}" target="_blank" class="btn btn-whatsapp">
                    <i class="fab fa-whatsapp"></i> WhatsApp
                </a>
            </div>
        </div>
    `).join('');
}

// Update booking status
async function updateStatus(id, status) {
    try {
        const { error } = await supabase
            .from('bookings')
            .update({ status: status })
            .eq('id', id);

        if (error) throw error;
        
        alert(`Booking ${status} successfully!`);
        loadBookings();
    } catch (error) {
        console.error('Error:', error);
        alert('Error updating status');
    }
}

// Open edit modal
async function openEditModal(id) {
    try {
        const { data: booking, error } = await supabase
            .from('bookings')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        
        document.getElementById('editBookingId').value = booking.id;
        document.getElementById('editName').value = booking.name;
        document.getElementById('editPhone').value = booking.phone;
        document.getElementById('editEmail').value = booking.email || '';
        document.getElementById('editService').value = booking.service;
        document.getElementById('editDate').value = booking.preferred_date;
        document.getElementById('editStatus').value = booking.status;
        document.getElementById('editDescription').value = booking.description || '';
        
        document.getElementById('editModal').style.display = 'block';
    } catch (error) {
        console.error('Error:', error);
        alert('Error loading booking details');
    }
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
}

// Handle edit form submission
document.getElementById('editForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const id = document.getElementById('editBookingId').value;
    const updatedData = {
        name: document.getElementById('editName').value,
        phone: document.getElementById('editPhone').value,
        email: document.getElementById('editEmail').value,
        service: document.getElementById('editService').value,
        preferred_date: document.getElementById('editDate').value,
        status: document.getElementById('editStatus').value,
        description: document.getElementById('editDescription').value
    };
    
    try {
        const { error } = await supabase
            .from('bookings')
            .update(updatedData)
            .eq('id', id);

        if (error) throw error;
        
        alert('Booking updated successfully!');
        closeEditModal();
        loadBookings();
    } catch (error) {
        console.error('Error:', error);
        alert('Error updating booking');
    }
});

// Close modal when clicking outside
document.getElementById('editModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeEditModal();
    }
});

// Tab navigation
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab
    document.getElementById(tabName + 'Content').classList.add('active');
    document.getElementById(tabName + 'Tab').classList.add('active');
}

// Load dashboard stats
async function loadDashboard() {
    try {
        const { data: bookings, error } = await supabase
            .from('bookings')
            .select('*');

        if (error) throw error;
        
        const total = bookings.length;
        const pending = bookings.filter(b => b.status === 'pending').length;
        const confirmed = bookings.filter(b => b.status === 'confirmed').length;
        
        document.getElementById('totalBookings').textContent = total;
        document.getElementById('pendingBookings').textContent = pending;
        document.getElementById('confirmedBookings').textContent = confirmed;
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// Load services
async function loadServices() {
    const container = document.getElementById('servicesContainer');
    
    // Default services if no database
    const defaultServices = [
        { id: 1, name: 'Legal Consultation', price: '₹2,000/hour', description: 'Expert legal advice tailored to your needs' },
        { id: 2, name: 'Document Drafting', price: '₹5,000+', description: 'Professional legal document preparation' },
        { id: 3, name: 'Court Representation', price: '₹10,000+', description: 'Skilled advocacy in court proceedings' },
        { id: 4, name: 'Legal Advisory', price: '₹15,000/month', description: 'Ongoing legal guidance for businesses' }
    ];
    
    // Try to load from localStorage first
    const savedServices = localStorage.getItem('services');
    const services = savedServices ? JSON.parse(savedServices) : defaultServices;
    
    container.innerHTML = services.map((service, index) => `
        <div class="service-edit-card" data-index="${index}">
            <div class="service-header">
                <h3 style="margin: 0; color: var(--primary-color);">Service ${index + 1}</h3>
                <button onclick="deleteService(${index})" class="btn btn-delete"><i class="fas fa-trash"></i> Delete</button>
            </div>
            <input type="text" id="serviceName${index}" value="${service.name}" placeholder="Service Name">
            <input type="text" id="servicePrice${index}" value="${service.price}" placeholder="Price">
            <textarea id="serviceDesc${index}" rows="3" placeholder="Description">${service.description}</textarea>
        </div>
    `).join('');
}

// Save services
function saveServices() {
    const services = [];
    const serviceCards = document.querySelectorAll('.service-edit-card');
    
    serviceCards.forEach((card) => {
        const index = card.dataset.index;
        services.push({
            id: services.length + 1,
            name: document.getElementById(`serviceName${index}`).value,
            price: document.getElementById(`servicePrice${index}`).value,
            description: document.getElementById(`serviceDesc${index}`).value
        });
    });
    
    // Save to localStorage
    localStorage.setItem('services', JSON.stringify(services));
    
    alert('Services saved successfully! Changes will reflect on the main website.');
}

// Add new service
function addService() {
    const savedServices = localStorage.getItem('services');
    const services = savedServices ? JSON.parse(savedServices) : [
        { id: 1, name: 'Legal Consultation', price: '₹2,000/hour', description: 'Expert legal advice tailored to your needs' },
        { id: 2, name: 'Document Drafting', price: '₹5,000+', description: 'Professional legal document preparation' },
        { id: 3, name: 'Court Representation', price: '₹10,000+', description: 'Skilled advocacy in court proceedings' },
        { id: 4, name: 'Legal Advisory', price: '₹15,000/month', description: 'Ongoing legal guidance for businesses' }
    ];
    
    services.push({
        id: services.length + 1,
        name: 'New Service',
        price: '₹0',
        description: 'Service description'
    });
    
    localStorage.setItem('services', JSON.stringify(services));
    loadServices();
}

// Delete service
function deleteService(index) {
    if (!confirm('Are you sure you want to delete this service?')) return;
    
    const savedServices = localStorage.getItem('services');
    const services = savedServices ? JSON.parse(savedServices) : [];
    
    services.splice(index, 1);
    localStorage.setItem('services', JSON.stringify(services));
    loadServices();
}

// Delete booking
async function deleteBooking(id) {
    if (!confirm('Are you sure you want to delete this booking? This action cannot be undone.')) return;
    
    try {
        const { error } = await supabase
            .from('bookings')
            .delete()
            .eq('id', id);

        if (error) throw error;
        
        alert('Booking deleted successfully!');
        loadBookings();
        loadDashboard();
    } catch (error) {
        console.error('Error:', error);
        alert('Error deleting booking: ' + error.message);
    }
}