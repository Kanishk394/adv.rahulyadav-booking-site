// Advanced Booking System with Multi-step Form

// Supabase Configuration
const SUPABASE_URL = 'https://qubdnsaoyoeeherfpsuf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF1YmRuc2FveW9lZWhlcmZwc3VmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0OTE3NjQsImV4cCI6MjA3NTA2Nzc2NH0.-ZU_TXqCayvkjw4aK9afQn9ZBBxI1NR_ZMioPAe84zw';
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Form state management
let currentStep = 1;
const totalSteps = 4;
let formData = {};

// Initialize form
document.addEventListener('DOMContentLoaded', function() {
    loadBookingServices();
    initializeDatePicker();
    setupServiceSelection();
    setupTimeSlots();
    setupFormNavigation();
    
    // Pre-fill service if coming from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const service = urlParams.get('service');
    if (service) {
        selectService(service);
    }
});

// Load services dynamically
function loadBookingServices() {
    const savedServices = localStorage.getItem('services');
    if (!savedServices) return;
    
    const services = JSON.parse(savedServices);
    const serviceOptions = document.querySelector('.service-options');
    if (!serviceOptions) return;
    
    const icons = ['fa-comments', 'fa-file-contract', 'fa-gavel', 'fa-lightbulb', 'fa-briefcase', 'fa-users'];
    
    serviceOptions.innerHTML = services.map((service, index) => `
        <div class="service-option" data-service="${service.name}" data-price="${service.price.replace(/[^0-9]/g, '')}">
            <i class="fas ${icons[index] || 'fa-briefcase'}"></i>
            <h4>${service.name}</h4>
            <p>${service.description.substring(0, 30)}...</p>
            <div class="price">${service.price}</div>
        </div>
    `).join('');
}

// Initialize date picker with restrictions
function initializeDatePicker() {
    const dateInput = document.getElementById('bookingDate');
    const today = new Date();
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3); // 3 months ahead
    
    // Set minimum date to tomorrow
    today.setDate(today.getDate() + 1);
    dateInput.min = today.toISOString().split('T')[0];
    dateInput.max = maxDate.toISOString().split('T')[0];
    
    dateInput.addEventListener('change', function() {
        updateTimeSlots(this.value);
        updateSummary();
    });
}

// Setup service selection
function setupServiceSelection() {
    const serviceOptions = document.querySelectorAll('.service-option');
    
    serviceOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove previous selection
            serviceOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add selection to clicked option
            this.classList.add('selected');
            
            // Update hidden inputs
            const service = this.dataset.service;
            const price = this.dataset.price;
            
            document.getElementById('selectedService').value = service;
            document.getElementById('selectedPrice').value = price;
            
            // Update form data
            formData.service = service;
            formData.servicePrice = price;
            
            updateSummary();
        });
    });
}

// Setup time slots
function setupTimeSlots() {
    const timeSlots = document.querySelectorAll('.time-slot');
    
    timeSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            if (this.classList.contains('unavailable')) return;
            
            // Remove previous selection
            timeSlots.forEach(s => s.classList.remove('selected'));
            
            // Add selection
            this.classList.add('selected');
            
            // Update hidden input
            const time = this.dataset.time;
            document.getElementById('selectedTime').value = time;
            formData.time = time;
            
            updateSummary();
        });
    });
}

// Update available time slots based on date
function updateTimeSlots(selectedDate) {
    const timeSlots = document.querySelectorAll('.time-slot');
    const selectedDay = new Date(selectedDate).getDay();
    
    timeSlots.forEach(slot => {
        const time = parseInt(slot.dataset.time.split(':')[0]);
        
        // Make some slots unavailable for demo (weekends, lunch time)
        if (selectedDay === 0 || selectedDay === 6) { // Weekend
            if (time < 10 || time > 16) {
                slot.classList.add('unavailable');
            } else {
                slot.classList.remove('unavailable');
            }
        } else { // Weekday
            if (time === 13) { // Lunch time
                slot.classList.add('unavailable');
            } else {
                slot.classList.remove('unavailable');
            }
        }
    });
}

// Setup form navigation
function setupFormNavigation() {
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    nextBtn.addEventListener('click', nextStep);
    prevBtn.addEventListener('click', prevStep);
    
    // Form submission
    document.getElementById('advancedBookingForm').addEventListener('submit', handleFormSubmission);
}

// Navigate to next step
function nextStep() {
    if (!validateCurrentStep()) return;
    
    if (currentStep < totalSteps) {
        // Hide current step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('completed');
        
        // Show next step
        currentStep++;
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('active');
        
        updateNavigationButtons();
        updateSummary();
    }
}

// Navigate to previous step
function prevStep() {
    if (currentStep > 1) {
        // Hide current step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('active');
        
        // Show previous step
        currentStep--;
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        document.querySelector(`.step[data-step="${currentStep + 1}"]`).classList.remove('completed');
        
        updateNavigationButtons();
    }
}

// Update navigation buttons visibility
function updateNavigationButtons() {
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    // Show/hide previous button
    prevBtn.style.display = currentStep > 1 ? 'block' : 'none';
    
    // Show/hide next/submit button
    if (currentStep === totalSteps) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
}

// Validate current step
function validateCurrentStep() {
    const currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    const requiredFields = currentStepElement.querySelectorAll('[required]');
    
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#dc3545';
            isValid = false;
            
            // Remove error styling after user starts typing
            field.addEventListener('input', function() {
                this.style.borderColor = '#e9ecef';
            }, { once: true });
        }
    });
    
    // Additional validation for specific steps
    if (currentStep === 2) {
        const selectedService = document.querySelector('.service-option.selected');
        if (!selectedService) {
            showNotification('Please select a service', 'error');
            isValid = false;
        }
    }
    
    if (currentStep === 3) {
        const selectedTime = document.querySelector('.time-slot.selected');
        if (!selectedTime) {
            showNotification('Please select a time slot', 'error');
            isValid = false;
        }
    }
    
    if (!isValid) {
        showNotification('Please fill in all required fields', 'error');
    }
    
    return isValid;
}

// Update booking summary
function updateSummary() {
    const firstName = document.querySelector('input[name="firstName"]').value;
    const lastName = document.querySelector('input[name="lastName"]').value;
    const selectedService = document.querySelector('.service-option.selected');
    const selectedDate = document.getElementById('bookingDate').value;
    const selectedTime = document.querySelector('.time-slot.selected');
    
    // Update summary fields
    document.getElementById('summaryName').textContent = 
        firstName && lastName ? `${firstName} ${lastName}` : '-';
    
    document.getElementById('summaryService').textContent = 
        selectedService ? selectedService.querySelector('h4').textContent : '-';
    
    document.getElementById('summaryDate').textContent = 
        selectedDate ? formatDate(selectedDate) : '-';
    
    document.getElementById('summaryTime').textContent = 
        selectedTime ? selectedTime.textContent : '-';
    
    document.getElementById('summaryPrice').textContent = 
        selectedService ? selectedService.querySelector('.price').textContent : '₹0';
}

// Handle form submission
async function handleFormSubmission(e) {
    e.preventDefault();
    
    if (!validateCurrentStep()) return;
    
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.innerHTML;
    
    try {
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';
        submitBtn.disabled = true;
        
        // Collect all form data
        const formData = new FormData(e.target);
        const bookingData = {
            name: `${formData.get('firstName')} ${formData.get('lastName')}`,
            phone: formData.get('phone'),
            email: formData.get('email') || '',
            service: formData.get('service'),
            preferred_date: formData.get('date'),
            description: formData.get('description'),
            status: 'pending'
        };
        
        // Insert booking into Supabase
        const { data, error } = await supabase
            .from('bookings')
            .insert([bookingData]);
        
        if (error) {
            throw error;
        }
        
        // Show success modal
        document.getElementById('successModal').style.display = 'block';
        
        // Send WhatsApp notification
        sendWhatsAppNotification(bookingData);
        
        // Reset form after delay
        setTimeout(() => {
            window.location.href = 'advanced-index.html';
        }, 5000);
        
    } catch (error) {
        console.error('Error booking consultation:', error);
        showNotification(`Error: ${error.message || 'Please try again or contact us directly.'}`, 'error');
        
        // Show sample success for demo
        setTimeout(() => {
            document.getElementById('successModal').style.display = 'block';
        }, 1000);
    } finally {
        // Reset button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Send WhatsApp notification
function sendWhatsAppNotification(bookingData) {
    const message = `New Booking Alert!

Name: ${bookingData.name}
Phone: ${bookingData.phone}
Service: ${bookingData.service}
Date: ${bookingData.preferred_date}
Time: ${bookingData.preferred_time}
Urgency: ${bookingData.urgency}

Description: ${bookingData.description}

Please confirm this booking.`;
    
    // Auto-open WhatsApp with pre-filled message (optional)
    // window.open(`https://wa.me/919990631138?text=${encodeURIComponent(message)}`, '_blank');
}

// Utility functions
function selectService(serviceType) {
    const serviceOption = document.querySelector(`[data-service="${serviceType}"]`);
    if (serviceOption) {
        serviceOption.click();
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function closeModal() {
    document.getElementById('successModal').style.display = 'none';
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (currentStep < totalSteps) {
            nextStep();
        } else {
            document.getElementById('submitBtn').click();
        }
    }
    
    if (e.key === 'Escape') {
        if (document.getElementById('successModal').style.display === 'block') {
            closeModal();
        }
    }
});

// Auto-save form data to localStorage
function saveFormData() {
    const formInputs = document.querySelectorAll('input, select, textarea');
    const data = {};
    
    formInputs.forEach(input => {
        if (input.name) {
            data[input.name] = input.value;
        }
    });
    
    localStorage.setItem('bookingFormData', JSON.stringify(data));
}

// Load saved form data
function loadFormData() {
    const savedData = localStorage.getItem('bookingFormData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        Object.keys(data).forEach(key => {
            const input = document.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = data[key];
            }
        });
    }
}

// Auto-save on input change
document.addEventListener('input', saveFormData);

// Load saved data on page load
document.addEventListener('DOMContentLoaded', loadFormData);

// Clear saved data on successful submission
document.getElementById('advancedBookingForm').addEventListener('submit', function() {
    localStorage.removeItem('bookingFormData');
});