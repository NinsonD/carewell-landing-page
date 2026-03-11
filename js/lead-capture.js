/**
 * Alternative Lead Capture Module
 * Standalone JavaScript for advanced form handling
 * This file can be imported as: <script src="js/lead-capture.js"></script>
 */

class CarewellLeadCapture {
  constructor(googleAppsScriptURL) {
    this.scriptURL = googleAppsScriptURL;
    this.forms = [];
    this.initialized = false;
  }

  /**
   * Initialize all forms on the page
   */
  initialize() {
    if (this.initialized) return;

    const forms = document.querySelectorAll('form');
    forms.forEach((form, index) => {
      this.attachFormHandler(form, index);
    });

    this.initialized = true;
    console.log(`✅ Lead capture initialized for ${forms.length} forms`);
  }

  /**
   * Attach submit handler to a form
   */
  attachFormHandler(form, index) {
    form.addEventListener('submit', (e) => this.handleFormSubmit(e, form));
    this.forms.push(form);
  }

  /**
   * Handle form submission
   */
  async handleFormSubmit(event, form) {
    event.preventDefault();

    // Extract form data
    const formData = this.extractFormData(form);

    // Validate data
    if (!this.validateData(formData)) {
      alert('Please fill in all required fields');
      return;
    }

    // Determine form source
    const formSource = this.getFormSource(form);

    // Show loading state
    const button = form.querySelector('button[type="submit"]');
    const originalText = button.textContent;
    button.textContent = '⏳ Sending...';
    button.disabled = true;

    try {
      // Submit to Google Sheet
      await this.submitToGoogleSheet(formData, formSource);

      // Show success message
      button.textContent = '✅ Consultation Booked! Check your email.';
      button.style.color = '#0F2A3F';

      // Reset form
      form.reset();

      // Log the submission
      this.logSubmission(formData, formSource);

      // Restore button after 3 seconds
      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        button.style.color = '';
      }, 3000);

    } catch (error) {
      console.error('Error submitting form:', error);
      button.textContent = '❌ Error. Please try again.';
      button.disabled = false;

      setTimeout(() => {
        button.textContent = originalText;
      }, 3000);
    }
  }

  /**
   * Extract data from form
   */
  extractFormData(form) {
    const data = {
      name: '',
      phone: '',
      email: '',
      service: ''
    };

    // Get all form inputs
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      const type = input.type || input.tagName.toLowerCase();

      if (input.type === 'text' && !data.name && input.placeholder.toLowerCase().includes('name')) {
        data.name = input.value;
      } else if (input.type === 'tel') {
        data.phone = input.value;
      } else if (input.type === 'email') {
        data.email = input.value;
      } else if (input.tagName.toLowerCase() === 'select') {
        data.service = input.value;
      }
    });

    return data;
  }

  /**
   * Validate form data
   */
  validateData(data) {
    // Check required fields
    if (!data.name || !data.name.trim()) return false;
    if (!data.phone || !data.phone.trim()) return false;
    if (!data.email || !data.email.trim()) return false;

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) return false;

    // Validate phone format (basic check)
    const phoneRegex = /[0-9\s+\-()]/;
    if (!phoneRegex.test(data.phone)) return false;

    return true;
  }

  /**
   * Determine which form was submitted
   */
  getFormSource(form) {
    if (form.closest('.hero-form-card')) return 'hero';
    if (form.closest('.mid-form')) return 'mid-page';
    if (form.closest('.contact-grid')) return 'contact';
    return 'unknown';
  }

  /**
   * Submit data to Google Sheet via Apps Script
   */
  async submitToGoogleSheet(data, source) {
    if (!this.scriptURL || this.scriptURL === 'YOUR_WEB_APP_URL') {
      console.warn('⚠️ Google Apps Script URL not configured');
      return;
    }

    const payload = {
      name: data.name,
      phone: data.phone,
      email: data.email,
      service: data.service || 'Not specified',
      source: source,
      timestamp: new Date().toISOString()
    };

    const response = await fetch(this.scriptURL, {
      method: 'POST',
      body: JSON.stringify(payload),
      mode: 'no-cors'
    });

    return response;
  }

  /**
   * Log submission to console and storage
   */
  logSubmission(data, source) {
    console.log('📝 Lead captured:', {
      name: data.name,
      email: data.email,
      source: source,
      timestamp: new Date().toLocaleTimeString()
    });

    // Optional: Save to localStorage for debugging
    const submissions = JSON.parse(localStorage.getItem('carewell_submissions') || '[]');
    submissions.push({
      ...data,
      source: source,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('carewell_submissions', JSON.stringify(submissions));
  }

  /**
   * Get submission count (from localStorage)
   */
  getSubmissionCount() {
    const submissions = JSON.parse(localStorage.getItem('carewell_submissions') || '[]');
    return submissions.length;
  }

  /**
   * Clear local submission history
   */
  clearLocalHistory() {
    localStorage.removeItem('carewell_submissions');
    console.log('✅ Local submission history cleared');
  }

  /**
   * Get all local submissions
   */
  getLocalSubmissions() {
    return JSON.parse(localStorage.getItem('carewell_submissions') || '[]');
  }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Get the script URL from the page (or define it here)
  const scriptURL = window.GOOGLE_APPS_SCRIPT_URL || 'YOUR_WEB_APP_URL';
  
  const leadCapture = new CarewellLeadCapture(scriptURL);
  leadCapture.initialize();

  // Make it available globally for debugging
  window.carewellLeadCapture = leadCapture;
});
