/**
 * Josie Stargazer - Readings and Meditation
 * Main Application JavaScript
 * Demo mode only - no data is sent, stored, or processed
 */

// ===================================================================
// Configuration (loaded from config.example.js)
// ===================================================================

// Default configuration if config.example.js is not loaded
const DEMO_CONFIG = {
  DEMO_MODE: true,
  showUnconfirmedPrices: false,
  verifiedInstagramUrl: null,
  verifiedFacebookUrl: null,
  sourceListedRates: {
    'video-call': { price: '€77', verified: false },
    'prerecorded': { price: '€7 or US$7.77', verified: false },
    'face-to-face': { price: '€77', verified: false },
    'meditation': { price: 'on request', verified: false }
  }
};

// Merge with any loaded config
const CONFIG = { ...DEMO_CONFIG, ...(typeof window !== 'undefined' ? window.DEMO_CONFIG : {}) };

// ===================================================================
// DOM Elements
// ===================================================================

const DOM = {
  // Form elements
  requestForm: document.getElementById('request-form'),
  modalForm: document.getElementById('modal-form'),
  
  // Form steps
  steps: {
    1: document.getElementById('step-1'),
    2: document.getElementById('step-2'),
    3: document.getElementById('step-3'),
    4: document.getElementById('step-4')
  },
  
  // Progress indicators
  progressSteps: document.querySelectorAll('.progress-step'),
  progressLines: document.querySelectorAll('.progress-line'),
  
  // Summary elements
  summaryList: document.getElementById('summary-list'),
  summaryService: document.getElementById('summary-service'),
  summaryFormat: document.getElementById('summary-format'),
  summaryDate: document.getElementById('summary-date'),
  summaryTime: document.getElementById('summary-time'),
  summaryTimezone: document.getElementById('summary-timezone'),
  summaryName: document.getElementById('summary-name'),
  summaryEmail: document.getElementById('summary-email'),
  summaryNotes: document.getElementById('summary-notes'),
  
  // Confirmation
  confirmationMessage: document.getElementById('confirmation-message'),
  simulateRequestBtn: document.getElementById('simulate-request'),
  
  // FAQ
  faqQuestion: document.getElementById('faq-question'),
  faqAnswer: document.getElementById('faq-answer'),
  faqSubmit: document.querySelector('.faq-submit'),
  exampleQuestions: document.querySelectorAll('.example-question'),
  
  // Navigation
  menuToggle: document.querySelector('.menu-toggle'),
  navList: document.getElementById('primary-navigation'),
  
  // Year
  currentYear: document.getElementById('current-year'),
  
  // Service cards
  serviceCards: document.querySelectorAll('.service-card'),
  selectServiceBtns: document.querySelectorAll('[data-action="select-service"]'),
  
  // All action buttons
  actionButtons: document.querySelectorAll('[data-action]')
};

// ===================================================================
// Form State
// ===================================================================

const formState = {
  currentStep: 1,
  serviceType: '',
  sessionFormat: '',
  preferredDate: '',
  preferredTime: '',
  timezone: '',
  name: '',
  email: '',
  notes: ''
};

// ===================================================================
// FAQ Knowledge Base
// ===================================================================

const FAQ_KNOWLEDGE_BASE = {
  // Service format questions
  'what services do you offer': {
    answer: 'Josie offers four main services: Video Call Reading (live, worldwide), Prerecorded Reading (one-card or one-minute video, worldwide), Face-to-Face Reading (in person, Netherlands only, with optional outdoor walking reading/coaching), and Meditation Sessions (individual or small group, online or in person in the Netherlands).'
  },
  'what service do you offer': {
    answer: 'Josie offers four main services: Video Call Reading, Prerecorded Reading, Face-to-Face Reading (Netherlands only), and Meditation Sessions.'
  },
  'services': {
    answer: 'Josie offers Video Call Reading, Prerecorded Reading, Face-to-Face Reading (Netherlands only), and Meditation Sessions.'
  },
  'service types': {
    answer: 'The available service types are: Video Call Reading, Prerecorded Reading, Face-to-Face Reading, and Meditation Sessions.'
  },
  
  // Availability questions
  'where are sessions held': {
    answer: 'Video call and prerecorded readings can be done from anywhere with an internet connection. Face-to-face readings and in-person meditation sessions are available in the Netherlands only.'
  },
  'netherlands only': {
    answer: 'Yes, face-to-face readings and in-person meditation sessions are available in the Netherlands only. Video call and prerecorded readings are available worldwide.'
  },
  'face to face location': {
    answer: 'Face-to-face readings are available in the Netherlands only.'
  },
  'in person sessions': {
    answer: 'In-person sessions (readings and meditation) are available in the Netherlands only.'
  },
  'online sessions': {
    answer: 'Yes, Video Call Reading and Prerecorded Reading are available online worldwide. Meditation sessions can also be conducted online.'
  },
  'worldwide': {
    answer: 'Video Call Reading, Prerecorded Reading, and online Meditation Sessions are available worldwide. Face-to-face sessions are Netherlands only.'
  },
  'available outside netherlands': {
    answer: 'Face-to-face readings are only available in the Netherlands. However, Video Call Reading, Prerecorded Reading, and online Meditation Sessions are available anywhere with an internet connection.'
  },
  'are face-to-face sessions available outside the netherlands': {
    answer: 'No, face-to-face sessions are only available in the Netherlands. For other locations, please consider Video Call Reading or Prerecorded Reading.'
  },
  
  // Process questions
  'how do i request a session': {
    answer: 'Use the request form: select your service, provide your preferred date/time and timezone, enter your name and email, and submit. Josie will review your request and confirm the details personally. This demo does not send actual requests.'
  },
  'request process': {
    answer: 'The process is: 1) Choose your service from the available options, 2) Fill in the request form with your preferences and contact details, 3) Josie will review and confirm the details personally.'
  },
  'how does the request process work': {
    answer: 'Choose your service, fill in the request form with your preferred date/time, timezone, name, and email. Josie will review your request and contact you to confirm availability and details.'
  },
  'how to book': {
    answer: 'This is a demo, so no actual booking is made. In the real process, you would fill in the request form and Josie would confirm the details with you directly.'
  },
  'booking process': {
    answer: 'Fill in the request form with your preferences. Josie will review and confirm availability. This is not an automated booking system.'
  },
  
  // Privacy questions
  'privacy': {
    answer: 'Please see the Privacy page for information about data handling. In this demo, no data is collected or stored.'
  },
  'what is your privacy policy': {
    answer: 'Please see the Privacy page for complete information. In this demo, no personal data is collected, stored, or transmitted.'
  },
  'data collection': {
    answer: 'In this demo, no data is collected or stored. The Privacy page explains what data handling would occur in a real implementation.'
  },
  'personal information': {
    answer: 'Please do not include sensitive personal information such as birth dates, relationship histories, religious beliefs, health details, or documents in any request.'
  },
  
  // Contact questions
  'how to contact': {
    answer: 'You can reach Josie at stargazerjosie@gmail.com.'
  },
  'contact josie': {
    answer: 'You can contact Josie directly at stargazerjosie@gmail.com.'
  },
  'email': {
    answer: 'Josie can be reached at stargazerjosie@gmail.com.'
  },
  'email address': {
    answer: 'Josie\'s email address is stargazerjosie@gmail.com.'
  },
  
  // Payment questions
  'payment methods': {
    answer: 'PayPal and Tikkie are mentioned as accepted payment methods. Please confirm directly with Josie for current options.'
  },
  'what payment methods are accepted': {
    answer: 'PayPal and Tikkie are mentioned, but no verified payment links are available. Please confirm payment methods directly with Josie.'
  },
  'paypal': {
    answer: 'PayPal is mentioned as an accepted payment method. Please confirm with Josie.'
  },
  'tikkie': {
    answer: 'Tikkie is mentioned as an accepted payment method. Please confirm with Josie.'
  },
  
  // Price questions
  'prices': {
    answer: 'Prices need to be confirmed with Josie directly. The source mentions various rates, but these require owner verification.'
  },
  'what are the prices': {
    answer: 'Prices are to be confirmed with Josie directly. Please contact her for current pricing information.'
  },
  'how much': {
    answer: 'Please contact Josie directly for current pricing information.'
  },
  'cost': {
    answer: 'Please contact Josie directly for pricing information.'
  },
  
  // Duration questions
  'how long': {
    answer: 'Video call and face-to-face readings typically last 30-60 minutes. Prerecorded readings are 1-2 minutes. Meditation session durations vary based on your preferences.'
  },
  'duration': {
    answer: 'Video call and face-to-face readings: 30-60 minutes. Prerecorded readings: 1-2 minutes. Meditation: varies based on your preferences.'
  },
  'session length': {
    answer: 'Video call and face-to-face readings typically last 30-60 minutes. Prerecorded readings are 1-2 minutes.'
  },
  
  // Format questions
  'video call': {
    answer: 'Video Call Reading is a live, personal reading conducted via video call. You can connect from anywhere with an internet connection.'
  },
  'prerecorded': {
    answer: 'Prerecorded Reading is a one-card or one-minute personal reading delivered as a video message you can watch anytime.'
  },
  'face to face': {
    answer: 'Face-to-Face Reading is an in-person session available in the Netherlands only. Optional outdoor walking reading/coaching is also available.'
  },
  'meditation': {
    answer: 'Meditation Sessions are available individually or in small groups, online or in person in the Netherlands.'
  },
  'outdoor walking': {
    answer: 'Outdoor walking reading/coaching is available as an option for face-to-face sessions in the Netherlands. Please specify this preference in your request.'
  },
  
  // Group questions
  'group sessions': {
    answer: 'Meditation sessions can be conducted in small groups. Other services are typically individual. Please specify your preference in your request.'
  },
  'small group': {
    answer: 'Small group meditation sessions are available. Please specify the group size and preferences in your request.'
  },
  
  // Confirmation questions
  'how will josie contact me': {
    answer: 'Josie will contact you via the email address you provide in the request form to confirm details and availability.'
  },
  'confirmation': {
    answer: 'Josie will review your request and contact you via email to confirm availability and next steps.'
  },
  
  // Demo-specific questions
  'is this a demo': {
    answer: 'Yes, this is a concept demo. No actual requests are sent, bookings are made, or data is stored.'
  },
  'demo': {
    answer: 'This is a concept demo. No requests are sent, no bookings are made, and no data is collected or stored.'
  },
  'concept demo': {
    answer: 'Yes, this is a concept demo to showcase the user experience. No actual functionality is implemented.'
  },
  
  // Catch-all for unanswerable questions
  'default': {
    answer: 'Please ask Josie directly so she can confirm. This demo FAQ helper can only answer questions about service formats, availability, the request process, privacy, and contact information.'
  }
};

// ===================================================================
// Utility Functions
// ===================================================================

/**
 * Normalize a question for matching against the knowledge base
 */
function normalizeQuestion(question) {
  return question
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * Find the best matching answer for a question
 */
function getFAQAnswer(question) {
  const normalized = normalizeQuestion(question);
  
  // Check for exact matches
  if (FAQ_KNOWLEDGE_BASE[normalized]) {
    return FAQ_KNOWLEDGE_BASE[normalized].answer;
  }
  
  // Check for partial matches
  for (const [key, value] of Object.entries(FAQ_KNOWLEDGE_BASE)) {
    if (key !== 'default' && normalized.includes(key)) {
      return value.answer;
    }
  }
  
  // Return default answer
  return FAQ_KNOWLEDGE_BASE['default'].answer;
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Update price display based on configuration
 */
function updatePrices() {
  if (!CONFIG.showUnconfirmedPrices) {
    // All prices show as "Price to be confirmed"
    const priceElements = document.querySelectorAll('.price-unconfirmed');
    priceElements.forEach(el => {
      el.textContent = 'Price to be confirmed';
    });
  } else {
    // Show source-listed rates with verification status
    Object.entries(CONFIG.sourceListedRates).forEach(([service, rate]) => {
      const serviceCard = document.querySelector(`[data-service="${service}"]`);
      if (serviceCard) {
        const priceElement = serviceCard.querySelector('.price-unconfirmed');
        if (priceElement && rate.verified) {
          priceElement.textContent = rate.price;
          priceElement.classList.remove('price-unconfirmed');
        }
      }
    });
  }
}

// ===================================================================
// Form Validation
// ===================================================================

const validators = {
  serviceType: {
    validate: (value) => value !== '',
    message: 'Please select a service type'
  },
  timezone: {
    validate: (value) => value !== '',
    message: 'Please select your timezone'
  },
  name: {
    validate: (value) => value.length >= 2 && value.length <= 100,
    message: 'Please enter a valid name (2-100 characters)'
  },
  email: {
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message: 'Please enter a valid email address'
  }
};

/**
 * Validate a form step
 */
function validateStep(stepNumber) {
  let isValid = true;
  const step = DOM.steps[stepNumber];
  
  if (!step) return true;
  
  // Get all required fields for this step
  const requiredFields = [];
  
  switch (stepNumber) {
    case 1:
      requiredFields.push('serviceType');
      break;
    case 2:
      requiredFields.push('timezone');
      break;
    case 3:
      requiredFields.push('name', 'email');
      break;
  }
  
  // Validate each field
  requiredFields.forEach(fieldName => {
    const field = step.querySelector(`[name="${fieldName}"]`);
    const errorElement = step.querySelector(`#${fieldName}-error`);
    const validator = validators[fieldName];
    
    if (field && validator) {
      const value = field.value;
      const isFieldValid = validator.validate(value);
      
      if (!isFieldValid) {
        isValid = false;
        if (errorElement) {
          errorElement.textContent = validator.message;
        }
        field.classList.add('error');
        field.setAttribute('aria-invalid', 'true');
      } else {
        if (errorElement) {
          errorElement.textContent = '';
        }
        field.classList.remove('error');
        field.setAttribute('aria-invalid', 'false');
      }
    }
  });
  
  return isValid;
}

/**
 * Clear all error messages
 */
function clearErrors() {
  const errorMessages = document.querySelectorAll('.error-message');
  errorMessages.forEach(el => {
    el.textContent = '';
  });
  
  const errorFields = document.querySelectorAll('.error');
  errorFields.forEach(el => {
    el.classList.remove('error');
    el.setAttribute('aria-invalid', 'false');
  });
}

// ===================================================================
// Form Navigation
// ===================================================================

/**
 * Collect form data for current step
 */
function collectStepData(stepNumber) {
  const step = DOM.steps[stepNumber];
  if (!step) return;
  
  const formData = new FormData(step);
  
  for (const [key, value] of formData.entries()) {
    formState[key] = value;
  }
  
  // Also collect non-form fields
  const textarea = step.querySelector('textarea[name="sessionFormat"]');
  if (textarea) {
    formState.sessionFormat = textarea.value;
  }
  
  const dateInput = step.querySelector('input[name="preferredDate"]');
  if (dateInput) {
    formState.preferredDate = dateInput.value;
  }
  
  const timeInput = step.querySelector('input[name="preferredTime"]');
  if (timeInput) {
    formState.preferredTime = timeInput.value;
  }
  
  const notesInput = step.querySelector('textarea[name="notes"]');
  if (notesInput) {
    formState.notes = notesInput.value;
  }
}

/**
 * Populate form data for a step
 */
function populateStepData(stepNumber) {
  const step = DOM.steps[stepNumber];
  if (!step) return;
  
  // Populate radio buttons
  const serviceTypeRadio = step.querySelector(`input[name="serviceType"][value="${formState.serviceType}"]`);
  if (serviceTypeRadio) {
    serviceTypeRadio.checked = true;
  }
  
  // Populate text inputs
  const textInputs = step.querySelectorAll('input[type="text"], input[type="email"], textarea');
  textInputs.forEach(input => {
    const fieldName = input.name;
    if (formState[fieldName] !== undefined) {
      input.value = formState[fieldName];
    }
  });
  
  // Populate select
  const selectInput = step.querySelector('select[name="timezone"]');
  if (selectInput && formState.timezone) {
    selectInput.value = formState.timezone;
  }
}

/**
 * Update summary display
 */
function updateSummary() {
  if (!DOM.summaryService) return;
  
  // Service type
  const serviceLabels = {
    'video-call': 'Video Call Reading',
    'prerecorded': 'Prerecorded Reading',
    'face-to-face': 'Face-to-Face Reading',
    'meditation': 'Meditation Session'
  };
  DOM.summaryService.textContent = serviceLabels[formState.serviceType] || formState.serviceType || '';
  
  // Other fields
  DOM.summaryFormat.textContent = formState.sessionFormat || '';
  DOM.summaryDate.textContent = formState.preferredDate || '';
  DOM.summaryTime.textContent = formState.preferredTime || '';
  DOM.summaryTimezone.textContent = formState.timezone ? formState.timezone.replace('UTC', 'UTC ') : '';
  DOM.summaryName.textContent = formState.name || '';
  DOM.summaryEmail.textContent = formState.email || '';
  DOM.summaryNotes.textContent = formState.notes || '';
}

/**
 * Update progress indicator
 */
function updateProgress() {
  DOM.progressSteps.forEach((step, index) => {
    const stepNumber = index + 1;
    step.classList.remove('completed');
    step.removeAttribute('aria-current');
    
    if (stepNumber < formState.currentStep) {
      step.classList.add('completed');
    } else if (stepNumber === formState.currentStep) {
      step.setAttribute('aria-current', 'step');
    }
  });
  
  DOM.progressLines.forEach((line, index) => {
    if (index < formState.currentStep - 1) {
      line.classList.add('completed');
    } else {
      line.classList.remove('completed');
    }
  });
}

/**
 * Show a specific form step
 */
function showStep(stepNumber) {
  // Hide all steps
  Object.values(DOM.steps).forEach(step => {
    step.classList.remove('active');
  });
  
  // Show the requested step
  const step = DOM.steps[stepNumber];
  if (step) {
    step.classList.add('active');
  }
  
  // Update state
  formState.currentStep = stepNumber;
  
  // Update progress
  updateProgress();
  
  // Update summary if on step 4
  if (stepNumber === 4) {
    updateSummary();
  }
  
  // Focus first focusable element in the step
  const focusableElements = step.querySelectorAll('input, select, textarea, button');
  if (focusableElements.length > 0) {
    focusableElements[0].focus();
  }
}

/**
 * Navigate to next step
 */
function nextStep(fromStep) {
  // Validate current step
  if (!validateStep(fromStep)) {
    return;
  }
  
  // Collect data
  collectStepData(fromStep);
  
  // Show next step
  showStep(fromStep + 1);
  
  // Populate data if going back
  populateStepData(fromStep + 1);
}

/**
 * Navigate to previous step
 */
function prevStep(fromStep) {
  // Collect data
  collectStepData(fromStep);
  
  // Show previous step
  showStep(fromStep - 1);
  
  // Populate data
  populateStepData(fromStep - 1);
}

/**
 * Reset the form
 */
function resetForm() {
  // Reset form state
  formState.currentStep = 1;
  formState.serviceType = '';
  formState.sessionFormat = '';
  formState.preferredDate = '';
  formState.preferredTime = '';
  formState.timezone = '';
  formState.name = '';
  formState.email = '';
  formState.notes = '';
  
  // Reset form fields
  if (DOM.requestForm) {
    DOM.requestForm.reset();
  }
  
  // Clear errors
  clearErrors();
  
  // Hide confirmation
  if (DOM.confirmationMessage) {
    DOM.confirmationMessage.classList.add('hidden');
  }
  
  // Show first step
  showStep(1);
  
  // Update progress
  updateProgress();
  
  // Update summary
  updateSummary();
}

/**
 * Simulate request submission
 */
function simulateRequest() {
  // Collect all data
  collectStepData(4);
  
  // Validate step 4 (summary doesn't need validation, but check required fields)
  if (!validateStep(4)) {
    return;
  }
  
  // Hide form steps
  Object.values(DOM.steps).forEach(step => {
    step.classList.remove('active');
  });
  
  // Show confirmation
  if (DOM.confirmationMessage) {
    DOM.confirmationMessage.classList.remove('hidden');
  }
  
  // Scroll to confirmation
  if (DOM.confirmationMessage) {
    DOM.confirmationMessage.scrollIntoView({ behavior: 'smooth' });
  }
}

// ===================================================================
// FAQ Handler
// ===================================================================

/**
 * Handle FAQ question
 */
function handleFAQQuestion(question) {
  const answer = getFAQAnswer(question);
  
  if (DOM.faqAnswer) {
    DOM.faqAnswer.textContent = answer;
    DOM.faqAnswer.classList.remove('hidden');
    
    // Scroll to answer
    DOM.faqAnswer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// ===================================================================
// Navigation Handler
// ===================================================================

/**
 * Toggle mobile navigation
 */
function toggleNavigation() {
  if (!DOM.menuToggle || !DOM.navList) return;
  
  const isExpanded = DOM.menuToggle.getAttribute('aria-expanded') === 'true';
  DOM.menuToggle.setAttribute('aria-expanded', !isExpanded);
  
  if (isExpanded) {
    DOM.navList.style.display = 'none';
    DOM.menuToggle.setAttribute('aria-label', 'Menu');
  } else {
    DOM.navList.style.display = 'flex';
    DOM.menuToggle.setAttribute('aria-label', 'Close menu');
  }
}

/**
 * Close mobile navigation
 */
function closeNavigation() {
  if (!DOM.menuToggle || !DOM.navList) return;
  
  DOM.menuToggle.setAttribute('aria-expanded', 'false');
  DOM.navList.style.display = 'none';
  DOM.menuToggle.setAttribute('aria-label', 'Menu');
}

// ===================================================================
// Service Card Handler
// ===================================================================

/**
 * Handle service card selection
 */
function handleServiceSelection(service) {
  // Set the service type
  formState.serviceType = service;
  
  // Select the corresponding radio button
  const radio = document.querySelector(`input[name="serviceType"][value="${service}"]`);
  if (radio) {
    radio.checked = true;
  }
  
  // Scroll to request section
  const requestSection = document.getElementById('request');
  if (requestSection) {
    requestSection.scrollIntoView({ behavior: 'smooth' });
  }
  
  // Show first step of form
  showStep(1);
  populateStepData(1);
  
  // Close mobile nav if open
  closeNavigation();
}

// ===================================================================
// Initialization
// ===================================================================

/**
 * Initialize the application
 */
function init() {
  // Set current year
  if (DOM.currentYear) {
    DOM.currentYear.textContent = new Date().getFullYear();
  }
  
  // Update prices based on config
  updatePrices();
  
  // Initialize form
  if (DOM.requestForm) {
    showStep(1);
    updateProgress();
    updateSummary();
  }
  
  // Set up event listeners
  setupEventListeners();
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
  // Action buttons
  if (DOM.actionButtons) {
    DOM.actionButtons.forEach(btn => {
      const action = btn.getAttribute('data-action');
      
      switch (action) {
        case 'next-step':
          btn.addEventListener('click', () => {
            const fromStep = parseInt(btn.getAttribute('data-from'));
            nextStep(fromStep);
          });
          break;
          
        case 'prev-step':
          btn.addEventListener('click', () => {
            const fromStep = parseInt(btn.getAttribute('data-from'));
            prevStep(fromStep);
          });
          break;
          
        case 'simulate':
          btn.addEventListener('click', simulateRequest);
          break;
          
        case 'reset-form':
          btn.addEventListener('click', resetForm);
          break;
          
        case 'select-service':
          btn.addEventListener('click', () => {
            const service = btn.getAttribute('data-service');
            handleServiceSelection(service);
          });
          break;
          
        case 'ask-faq':
          btn.addEventListener('click', () => {
            const question = DOM.faqQuestion.value;
            if (question.trim()) {
              handleFAQQuestion(question);
            }
          });
          break;
          
        case 'close-modal':
          btn.addEventListener('click', () => {
            const modal = document.getElementById('request-modal');
            if (modal) {
              modal.close();
            }
          });
          break;
          
        case 'toggle-navigation':
        case 'menu':
          btn.addEventListener('click', toggleNavigation);
          break;
      }
    });
  }
  
  // FAQ question input (Enter key)
  if (DOM.faqQuestion) {
    DOM.faqQuestion.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const question = DOM.faqQuestion.value;
        if (question.trim()) {
          handleFAQQuestion(question);
        }
      }
    });
  }
  
  // Example questions
  if (DOM.exampleQuestions) {
    DOM.exampleQuestions.forEach(btn => {
      btn.addEventListener('click', () => {
        const question = btn.getAttribute('data-question');
        if (DOM.faqQuestion) {
          DOM.faqQuestion.value = question;
        }
        handleFAQQuestion(question);
      });
    });
  }
  
  // Menu toggle
  if (DOM.menuToggle) {
    DOM.menuToggle.addEventListener('click', toggleNavigation);
  }
  
  // Close nav on link click (mobile)
  const navLinks = document.querySelectorAll('.nav-list a');
  navLinks.forEach(link => {
    link.addEventListener('click', closeNavigation);
  });
  
  // Form field validation on change
  const formFields = document.querySelectorAll('input, select, textarea');
  formFields.forEach(field => {
    field.addEventListener('change', () => {
      // Clear error when user changes the field
      const fieldName = field.name;
      const errorElement = document.getElementById(`${fieldName}-error`);
      if (errorElement) {
        errorElement.textContent = '';
      }
      field.classList.remove('error');
      field.setAttribute('aria-invalid', 'false');
    });
  });
  
  // Keyboard navigation for radio group
  const radioGroups = document.querySelectorAll('.radio-group');
  radioGroups.forEach(group => {
    const radios = group.querySelectorAll('input[type="radio"]');
    radios.forEach((radio, index) => {
      radio.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          const nextIndex = (index + 1) % radios.length;
          radios[nextIndex].focus();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const prevIndex = (index - 1 + radios.length) % radios.length;
          radios[prevIndex].focus();
        }
      });
    });
  });
  
  // Close modal on backdrop click
  const modal = document.getElementById('request-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.close();
      }
    });
  }
  
  // Service card clicks
  if (DOM.serviceCards) {
    DOM.serviceCards.forEach(card => {
      card.addEventListener('click', (e) => {
        // Check if the click was on a button
        if (e.target.tagName === 'BUTTON') return;
        
        const service = card.getAttribute('data-service');
        if (service) {
          handleServiceSelection(service);
        }
      });
    });
  }
  
  // Handle Enter key on service cards for accessibility
  if (DOM.serviceCards) {
    DOM.serviceCards.forEach(card => {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const service = card.getAttribute('data-service');
          if (service) {
            handleServiceSelection(service);
          }
        }
      });
      
      // Make cards focusable
      card.setAttribute('tabindex', '0');
    });
  }
}

// ===================================================================
// Initialize on DOM Load
// ===================================================================

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    normalizeQuestion,
    getFAQAnswer,
    escapeHTML,
    updatePrices,
    validateStep,
    clearErrors,
    collectStepData,
    populateStepData,
    updateSummary,
    updateProgress,
    showStep,
    nextStep,
    prevStep,
    resetForm,
    simulateRequest,
    handleFAQQuestion,
    toggleNavigation,
    closeNavigation,
    handleServiceSelection,
    init,
    setupEventListeners,
    CONFIG,
    formState
  };
}
