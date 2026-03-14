// Booking Form Handler
// This script handles all booking form submissions across the site

class BookingFormHandler {
  constructor(formId, eventType) {
    this.form = document.getElementById(formId);
    this.eventType = eventType || 'other';
    
    if (this.form) {
      this.init();
    }
  }

  init() {
    this.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.submitBooking();
    });
  }

  async submitBooking() {
    // Get form data
    const formData = {
      eventType: this.getEventTypeValue(),
      facilities: this.getFacilitiesValue(),
      guests: parseInt(document.getElementById('guests')?.value || 1),
      eventDate: document.getElementById('event-date')?.value,
      budget: document.getElementById('budget')?.value,
      message: document.getElementById('message')?.value || '',
      contactName: this.getContactName(),
      contactEmail: this.getContactEmail(),
      contactPhone: this.getContactPhone()
    };

    // Validate
    if (!formData.contactName || !formData.contactEmail || !formData.contactPhone) {
      this.showError('Please fill in all required contact details.');
      return;
    }

    if (!formData.eventDate) {
      this.showError('Please select an event date.');
      return;
    }

    if (!formData.budget) {
      this.showError('Please select a budget range.');
      return;
    }

    // Show loading
    const submitBtn = this.form.querySelector('button[type="submit"]');
    const originalText = submitBtn?.textContent || 'Submit';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';
    }

    try {
      const result = await API.createBooking(formData);
      
      if (result.success) {
        this.showSuccess('Thank you for your booking request! We will contact you shortly.');
        this.form.reset();
      }
    } catch (error) {
      this.showError(error.message || 'Failed to submit booking. Please try again.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  }

  getEventTypeValue() {
    const eventSelect = document.getElementById('eventType');
    if (eventSelect) {
      return eventSelect.value;
    }
    return this.eventType;
  }

  getFacilitiesValue() {
    const facilitiesSelect = document.getElementById('facilities') || 
                            document.querySelector('select[name="facilities"]');
    if (facilitiesSelect) {
      return facilitiesSelect.value;
    }
    return '';
  }

  getContactName() {
    const nameInput = document.getElementById('name') || 
                      document.querySelector('input[name="name"]');
    return nameInput?.value || '';
  }

  getContactEmail() {
    const emailInput = document.getElementById('email') || 
                       document.querySelector('input[name="email"]');
    return emailInput?.value || '';
  }

  getContactPhone() {
    const phoneInput = document.getElementById('phone') || 
                       document.querySelector('input[name="phone"]');
    return phoneInput?.value || '';
  }

  showError(message) {
    this.removeAlerts();
    const alertDiv = document.createElement('div');
    alertDiv.className = 'booking-alert booking-alert-error';
    alertDiv.textContent = message;
    this.form.insertBefore(alertDiv, this.form.firstChild);
    
    setTimeout(() => alertDiv.remove(), 5000);
  }

  showSuccess(message) {
    this.removeAlerts();
    const alertDiv = document.createElement('div');
    alertDiv.className = 'booking-alert booking-alert-success';
    alertDiv.textContent = message;
    this.form.insertBefore(alertDiv, this.form.firstChild);
    
    setTimeout(() => alertDiv.remove(), 5000);
  }

  removeAlerts() {
    const existing = this.form.querySelectorAll('.booking-alert');
    existing.forEach(el => el.remove());
  }
}

// Add booking alert styles
const bookingStyle = document.createElement('style');
bookingStyle.textContent = `
  .booking-alert {
    padding: 15px 20px;
    border-radius: 8px;
    margin-bottom: 20px;
    font-weight: 500;
  }
  .booking-alert-error {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  }
  .booking-alert-success {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
  }
`;
document.head.appendChild(bookingStyle);

// Contact Form Handler
class ContactFormHandler {
  constructor(formId) {
    this.form = document.getElementById(formId);
    
    if (this.form) {
      this.init();
    }
  }

  init() {
    this.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.submitContact();
    });
  }

  async submitContact() {
    const formData = {
      name: document.getElementById('name')?.value,
      email: document.getElementById('email')?.value,
      phone: document.getElementById('phone')?.value || '',
      message: document.getElementById('message')?.value,
      eventType: document.getElementById('event-type')?.value || ''
    };

    if (!formData.name || !formData.email || !formData.message) {
      this.showError('Please fill in all required fields.');
      return;
    }

    const submitBtn = this.form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      const result = await API.submitContact(formData);
      
      if (result.success) {
        this.showSuccess('Thank you for your message! We will get back to you soon.');
        this.form.reset();
      }
    } catch (error) {
      this.showError(error.message || 'Failed to send message. Please try again.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    }
  }

  showError(message) {
    this.removeAlerts();
    const alertDiv = document.createElement('div');
    alertDiv.className = 'booking-alert booking-alert-error';
    alertDiv.textContent = message;
    this.form.insertBefore(alertDiv, this.form.firstChild);
    
    setTimeout(() => alertDiv.remove(), 5000);
  }

  showSuccess(message) {
    this.removeAlerts();
    const alertDiv = document.createElement('div');
    alertDiv.className = 'booking-alert booking-alert-success';
    alertDiv.textContent = message;
    this.form.insertBefore(alertDiv, this.form.firstChild);
    
    setTimeout(() => alertDiv.remove(), 5000);
  }

  removeAlerts() {
    if (!this.form) return;
    const existing = this.form.querySelectorAll('.booking-alert');
    existing.forEach(el => el.remove());
  }
}

// Auto-initialize forms when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  // Initialize booking form (for index1, index2, index3 pages)
  if (document.getElementById('contactForm')) {
    new BookingFormHandler('contactForm');
  }
  
  // Initialize main contact form (for index.html)
  if (document.querySelector('.contact__form')) {
    new ContactFormHandler('contactForm');
  }
});

