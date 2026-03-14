// This script should be added to the end of index1.html, index2.html, index3.html before the closing </body> tag
// Include the API and Booking scripts
// <script src="assets/js/api.js"></script>
// <script src="assets/js/booking.js"></script>

// Initialize booking form handler
document.addEventListener('DOMContentLoaded', function() {
  // Check if contactForm exists
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    // Add submit event listener
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = {
        eventType: document.getElementById('eventType')?.value || 'private',
        facilities: document.getElementById('eventType')?.value || '', // Using second select as facilities
        guests: parseInt(document.getElementById('guests')?.value || 1),
        eventDate: document.getElementById('event-date')?.value,
        budget: document.getElementById('budget')?.value,
        message: document.getElementById('message')?.value || '',
        contactName: document.getElementById('name')?.value,
        contactEmail: document.getElementById('email')?.value,
        contactPhone: document.getElementById('phone')?.value
      };

      // Validate required fields
      if (!formData.contactName || !formData.contactEmail || !formData.contactPhone) {
        alert('Please fill in all required fields');
        return;
      }
      
      if (!formData.eventDate) {
        alert('Please select an event date');
        return;
      }
      
      if (!formData.budget) {
        alert('Please select a budget range');
        return;
      }

      // Show loading state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn?.textContent || 'Submit';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      try {
        // Make API call
        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.success) {
          alert('Thank you for your booking request! We will contact you shortly.');
          contactForm.reset();
        } else {
          alert(result.message || 'Failed to submit booking');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Failed to submit booking. Please try again.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  }
});

