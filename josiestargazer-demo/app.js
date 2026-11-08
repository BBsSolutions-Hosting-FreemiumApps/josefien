/**
 * Josie Stargazer Demo - Main Application JavaScript
 * 
 * Features:
 * - Mobile navigation toggle
 * - Session request wizard (multi-step form)
 * - FAQ widget with deterministic responses
 * - Form validation
 * - Demo mode messaging
 * 
 * All data is in-memory only. No storage, no transmission.
 */

(function() {
  'use strict';

  // ===== Configuration =====
  const DEMO_MODE = true;
  const DEMO_DISCLAIMER = 'Concept demo — no requests are sent';
  const DEMO_CONFIRMATION = 'Demo only — nothing has been sent or booked';

  // ===== DOM Elements =====
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.getElementById('nav-menu');
  const wizardSection = document.getElementById('wizard-section');
  const wizardOverlay = document.getElementById('wizard-overlay');
  const wizardForm = document.getElementById('session-request-form');
  const wizardCloseBtn = document.querySelector('.wizard__close');
  const wizardSuccess = document.getElementById('wizard-success');
  const wizardResetBtn = document.getElementById('wizard-reset');
  const simulateRequestBtn = document.getElementById('simulate-request');
  const faqQuestionInput = document.getElementById('faq-question');
  const faqAnswerOutput = document.getElementById('faq-answer');
  const faqSubmitBtn = document.querySelector('.faq-widget__submit');

  // Open wizard buttons
  const openWizardBtns = document.querySelectorAll('[data-open-wizard]');
  
  // Wizard step navigation
  const prevStepBtns = document.querySelectorAll('[data-prev-step]');
  const nextStepBtns = document.querySelectorAll('[data-next-step]');
  const closeWizardBtns = document.querySelectorAll('[data-close-wizard]');

  // ===== State =====
  let currentWizardStep = 1;
  let formData = {
    serviceType: '',
    sessionFormat: '',
    preferredDate: '',
    preferredTime: '',
    timezone: '',
    name: '',
    email: '',
    note: ''
  };

  // ===== FAQ Knowledge Base =====
  // Deterministic responses based on verified information only
  const faqKnowledgeBase = {
    // Service formats
    'what session formats are available': {
      answer: 'Josie offers four main formats: video call readings (live, one-on-one), prerecorded video readings (personalized video sent to you), face-to-face readings in the Netherlands, and meditation sessions (individual or small group, online or in person).'
    },
    'what formats are available': {
      answer: 'Josie offers video call readings, prerecorded video readings, face-to-face readings (Netherlands only), and meditation sessions.'
    },
    'session formats': {
      answer: 'Available formats: video call reading, prerecorded reading, face-to-face reading (Netherlands only), and meditation session.'
    },
    'video call reading': {
      answer: 'Video call readings are live one-on-one sessions via video call. You can discuss your questions and receive insights in real time.'
    },
    'prerecorded reading': {
      answer: 'Prerecorded readings are personalized video readings. Share your question or focus area, and Josie will create a video for you to watch at your convenience.'
    },
    'face to face reading': {
      answer: 'Face-to-face readings are personal sessions in person, available in the Netherlands only. Optional outdoor walking reading/coaching is also available.'
    },
    'meditation session': {
      answer: 'Meditation sessions are guided sessions for individuals or small groups, available online or in person in the Netherlands.'
    },
    
    // Availability
    'are face to face sessions available outside the netherlands': {
      answer: 'No, face-to-face readings are available in the Netherlands only. Online video call and prerecorded readings are available internationally.'
    },
    'netherlands only': {
      answer: 'Face-to-face readings and in-person meditation sessions are available in the Netherlands only. All other formats are available internationally.'
    },
    'international availability': {
      answer: 'Video call readings and prerecorded readings are available internationally. Face-to-face sessions are Netherlands only.'
    },
    'online sessions': {
      answer: 'Yes, video call readings, prerecorded readings, and online meditation sessions are all available.'
    },
    'in person sessions': {
      answer: 'In-person sessions (face-to-face readings and meditation) are available in the Netherlands only.'
    },
    
    // Request process
    'how do i request a session': {
      answer: 'Use the session request form: select your service type and format, indicate your preferred date and time as a request, provide your timezone, name, email, and any practical notes. Josie will then confirm details personally.'
    },
    'request process': {
      answer: 'The process is: choose your session format, submit a request with your preferences, and Josie will confirm details personally. No availability is checked automatically and no booking is made until Josie confirms.'
    },
    'how does the request process work': {
      answer: 'Choose your session format, submit a request with your preferred date/time, timezone, and contact information. Josie will review and confirm details personally. This is a request, not a confirmed booking.'
    },
    'is this a confirmed booking': {
      answer: 'No, submitting a request does not create a confirmed booking. Josie will review your request and confirm details and availability personally.'
    },
    
    // Pricing
    'what are the prices': {
      answer: 'Prices are to be confirmed. The source mentions various rates, but these are not verified current prices. Josie will confirm pricing when you contact her directly.'
    },
    'price': {
      answer: 'Prices are to be confirmed. Please contact Josie directly for current pricing information.'
    },
    'how much does a session cost': {
      answer: 'Session prices are to be confirmed. Please contact Josie directly for current pricing.'
    },
    'pricing': {
      answer: 'Pricing information is to be confirmed. Please ask Josie directly for current rates.'
    },
    
    // Privacy
    'privacy': {
      answer: 'This demo form works entirely in memory and does not send, store, or process any personal data. In a real implementation, Josie would handle your information according to her privacy policy. Please do not include sensitive personal information in any request.'
    },
    'is my information safe': {
      answer: 'In this demo, no data is collected or stored. In a real implementation, Josie would have appropriate privacy and security measures in place.'
    },
    'what information do you collect': {
      answer: 'This is a demo only. No information is collected, stored, or transmitted. In a real implementation, only necessary information for session requests would be collected with appropriate consent.'
    },
    'sensitive information': {
      answer: 'Please do not include sensitive personal information such as birth dates, relationship histories, health details, or religious beliefs in any request.'
    },
    
    // Contact
    'how can i contact josie': {
      answer: 'You can reach Josie at stargazerjosie@gmail.com.'
    },
    'email': {
      answer: 'Josie can be contacted at stargazerjosie@gmail.com.'
    },
    'contact': {
      answer: 'For questions or to request a session, please email stargazerjosie@gmail.com.'
    },
    'phone number': {
      answer: 'No verified phone number is available. Please use email to contact Josie.'
    },
    'address': {
      answer: 'No verified address is available. Face-to-face sessions are in the Netherlands, but no specific location is confirmed.'
    },
    
    // Timezone
    'timezone': {
      answer: 'Please specify your timezone when requesting a session so Josie can coordinate the timing appropriately.'
    },
    'what timezone': {
      answer: 'Josie is based in the Netherlands (Europe/Amsterdam timezone). Please provide your timezone when requesting a session.'
    },
    
    // Duration
    'how long is a session': {
      answer: 'Session durations vary: video call and face-to-face readings are typically 30-60 minutes. Prerecorded readings vary from 1-10 minutes depending on the selection. Meditation session durations are flexible.'
    },
    'session duration': {
      answer: 'Typical durations: video call and face-to-face readings are 30-60 minutes. Prerecorded readings are typically 1-10 minutes. Meditation sessions are flexible.'
    },
    
    // Group sessions
    'group sessions': {
      answer: 'Yes, meditation sessions can be arranged for small groups (typically 2-4 people). Video call readings are individual only.'
    },
    'small group': {
      answer: 'Small group meditation sessions are available for 2-4 people, online or in person in the Netherlands.'
    },
    
    // Outdoor sessions
    'outdoor sessions': {
      answer: 'Yes, optional outdoor walking reading/coaching is available for face-to-face sessions in the Netherlands.'
    },
    'walking reading': {
      answer: 'Outdoor walking reading/coaching is available as an option for face-to-face sessions in the Netherlands.'
    },
    
    // Payment
    'payment': {
      answer: 'Payment methods mentioned include PayPal and Tikkie, but no verified checkout or payment links are available. Payment details would be arranged directly with Josie.'
    },
    'paypal': {
      answer: 'PayPal is mentioned as a payment option, but no verified payment processing is set up. Payment would be arranged directly with Josie.'
    },
    
    // Social media
    'instagram': {
      answer: 'Social media handles mentioned include @josiestargazer, but these are not verified. No confirmed social media links are available at this time.'
    },
    'facebook': {
      answer: 'No verified Facebook URL is available at this time.'
    },
    
    // General
    'hello': {
      answer: 'Hello! How can I help you with information about Josie Stargazer\'s session formats, availability, or the request process?'
    },
    'hi': {
      answer: 'Hi there! Ask me about session formats, Netherlands/international online availability, the request process, privacy, or contact information.'
    },
    'help': {
      answer: 'I can answer questions about: session formats (video call, prerecorded, face-to-face, meditation), Netherlands/international availability, the request process, privacy, timezone handling, and contact information. For personal questions, please contact Josie directly.'
    },
    'what can you tell me': {
      answer: 'I can provide information about Josie Stargazer\'s services: reading and meditation formats, availability (Netherlands for in-person, international for online), the request process, and contact information. I cannot provide card readings, predictions, or personal advice.'
    }
  };

  // ===== Utility Functions =====
  
  /**
   * Normalize a question for matching in the knowledge base
   */
  function normalizeQuestion(question) {
    return question.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '');
  }

  /**
   * Find the best matching answer from the knowledge base
   */
  function findAnswer(question) {
    const normalized = normalizeQuestion(question);
    
    // Check for exact matches
    if (faqKnowledgeBase[normalized]) {
      return faqKnowledgeBase[normalized].answer;
    }
    
    // Check for partial matches (question contains key phrases)
    for (const [key, value] of Object.entries(faqKnowledgeBase)) {
      const keyWords = key.split(' ').filter(word => word.length > 3);
      const questionWords = normalized.split(' ');
      
      // Check if all key words from the knowledge base entry are in the question
      const allKeyWordsPresent = keyWords.every(keyWord => 
        questionWords.some(qWord => qWord.includes(keyWord))
      );
      
      if (allKeyWordsPresent && keyWords.length > 0) {
        return value.answer;
      }
    }
    
    // No match found
    return null;
  }

  /**
   * Show a message in the FAQ output
   */
  function showFaqMessage(message, isError = false) {
    faqAnswerOutput.innerHTML = `<p class="faq-widget__${isError ? 'error' : 'answer'}">${message}</p>`;
  }

  /**
   * Update summary display
   */
  function updateSummary() {
    const serviceTypeLabel = {
      'video-call': 'Video Call Reading',
      'prerecorded': 'Prerecorded Reading',
      'face-to-face': 'Face-to-Face Reading',
      'meditation': 'Meditation Session'
    };
    
    const sessionFormatLabel = {
      'individual': 'Individual',
      'group': 'Small Group (2-4 people)'
    };
    
    document.getElementById('summary-serviceType').textContent = 
      serviceTypeLabel[formData.serviceType] || formData.serviceType || '-';
    document.getElementById('summary-sessionFormat').textContent = 
      sessionFormatLabel[formData.sessionFormat] || formData.sessionFormat || '-';
    document.getElementById('summary-preferredDate').textContent = formData.preferredDate || '-';
    document.getElementById('summary-preferredTime').textContent = formData.preferredTime || '-';
    document.getElementById('summary-timezone').textContent = formData.timezone || '-';
    document.getElementById('summary-name').textContent = formData.name || '-';
    document.getElementById('summary-email').textContent = formData.email || '-';
    document.getElementById('summary-note').textContent = formData.note || 'None';
  }

  /**
   * Collect form data from current step
   */
  function collectFormData(step) {
    const stepElement = document.getElementById(`wizard-step-${step}`);
    if (!stepElement) return;
    
    const inputs = stepElement.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      formData[input.name] = input.value;
    });
  }

  /**
   * Populate form data into form fields
   */
  function populateFormData(step) {
    const stepElement = document.getElementById(`wizard-step-${step}`);
    if (!stepElement) return;
    
    const inputs = stepElement.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      if (formData[input.name] !== undefined) {
        input.value = formData[input.name];
      }
    });
  }

  /**
   * Validate current step
   */
  function validateStep(step) {
    const stepElement = document.getElementById(`wizard-step-${step}`);
    if (!stepElement) return true;
    
    let isValid = true;
    const requiredInputs = stepElement.querySelectorAll('[required]');
    
    requiredInputs.forEach(input => {
      const errorElement = document.getElementById(`error-${input.name}`);
      
      if (!input.value.trim()) {
        isValid = false;
        if (errorElement) {
          errorElement.textContent = 'This field is required';
        }
      } else if (input.type === 'email' && !validateEmail(input.value)) {
        isValid = false;
        if (errorElement) {
          errorElement.textContent = 'Please enter a valid email address';
        }
      } else if (input.minLength && input.value.length < input.minLength) {
        isValid = false;
        if (errorElement) {
          errorElement.textContent = `Please enter at least ${input.minLength} characters`;
        }
      } else {
        if (errorElement) {
          errorElement.textContent = '';
        }
      }
    });
    
    return isValid;
  }

  /**
   * Validate email format
   */
  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Show step
   */
  function showStep(step) {
    // Hide all steps
    document.querySelectorAll('.wizard__step').forEach(s => {
      s.hidden = true;
    });
    
    // Show current step
    const currentStepElement = document.getElementById(`wizard-step-${step}`);
    if (currentStepElement) {
      currentStepElement.hidden = false;
      populateFormData(step);
    }
    
    // Update step number display
    currentWizardStep = step;
  }

  /**
   * Show wizard
   */
  function showWizard(serviceType = '') {
    // Set initial service type if provided
    if (serviceType) {
      formData.serviceType = serviceType;
      const radio = document.querySelector(`input[name="serviceType"][value="${serviceType}"]`);
      if (radio) {
        radio.checked = true;
      }
    }
    
    // Reset to first step
    currentWizardStep = 1;
    showStep(1);
    updateSummary();
    
    // Show wizard
    wizardSection.setAttribute('aria-hidden', 'false');
    wizardOverlay.hidden = false;
    
    // Focus first input
    const firstInput = document.querySelector('#wizard-step-1 input, #wizard-step-1 select');
    if (firstInput) {
      firstInput.focus();
    }
    
    // Scroll to top of wizard
    wizardSection.scrollTop = 0;
  }

  /**
   * Close wizard
   */
  function closeWizard() {
    wizardSection.setAttribute('aria-hidden', 'true');
    wizardOverlay.hidden = true;
    
    // Reset form if needed
    // Note: We keep form data in memory for the demo
  }

  /**
   * Reset form
   */
  function resetForm() {
    formData = {
      serviceType: '',
      sessionFormat: '',
      preferredDate: '',
      preferredTime: '',
      timezone: '',
      name: '',
      email: '',
      note: ''
    };
    
    // Reset form fields
    wizardForm.reset();
    
    // Clear errors
    document.querySelectorAll('.form-error').forEach(el => {
      el.textContent = '';
    });
    
    // Reset to first step
    currentWizardStep = 1;
    showStep(1);
    updateSummary();
    
    // Hide success message
    wizardSuccess.hidden = true;
    
    // Show form
    wizardForm.style.display = 'grid';
  }

  /**
   * Submit form (demo only)
   */
  function submitForm() {
    // Collect all data
    collectFormData(currentWizardStep);
    
    // Validate all steps
    let allValid = true;
    for (let i = 1; i <= 4; i++) {
      if (!validateStep(i)) {
        allValid = false;
        break;
      }
    }
    
    if (!allValid) {
      // Show first step with errors
      showStep(1);
      return;
    }
    
    // Update summary one more time
    updateSummary();
    
    // Hide form, show success
    wizardForm.style.display = 'none';
    wizardSuccess.hidden = false;
    
    // Scroll to top
    wizardSection.scrollTop = 0;
  }

  // ===== Event Listeners =====
  
  // Mobile navigation toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.setAttribute('aria-expanded', !isExpanded);
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.setAttribute('aria-expanded', 'false');
      }
    });
    
    // Close menu when pressing Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Open wizard buttons
  openWizardBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const serviceType = btn.dataset.service || '';
      showWizard(serviceType);
    });
  });

  // Close wizard buttons
  closeWizardBtns.forEach(btn => {
    btn.addEventListener('click', closeWizard);
  });

  // Close on overlay click
  if (wizardOverlay) {
    wizardOverlay.addEventListener('click', closeWizard);
  }

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && wizardSection.getAttribute('aria-hidden') === 'false') {
      closeWizard();
    }
  });

  // Step navigation
  prevStepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentWizardStep > 1) {
        collectFormData(currentWizardStep);
        showStep(currentWizardStep - 1);
      }
    });
  });

  nextStepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      collectFormData(currentWizardStep);
      
      if (validateStep(currentWizardStep)) {
        if (currentWizardStep < 4) {
          showStep(currentWizardStep + 1);
          updateSummary();
        }
      }
    });
  });

  // Form submission
  if (wizardForm) {
    wizardForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitForm();
    });
  }

  // Simulate request button
  if (simulateRequestBtn) {
    simulateRequestBtn.addEventListener('click', (e) => {
      e.preventDefault();
      submitForm();
    });
  }

  // Reset button
  if (wizardResetBtn) {
    wizardResetBtn.addEventListener('click', resetForm);
  }

  // FAQ widget
  if (faqQuestionInput && faqSubmitBtn && faqAnswerOutput) {
    const handleFaqSubmit = () => {
      const question = faqQuestionInput.value.trim();
      
      if (!question) {
        showFaqMessage('Please enter a question.', true);
        return;
      }
      
      const answer = findAnswer(question);
      
      if (answer) {
        showFaqMessage(answer);
      } else {
        showFaqMessage('Please ask Josie directly so she can confirm.');
      }
    };
    
    faqSubmitBtn.addEventListener('click', handleFaqSubmit);
    
    faqQuestionInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleFaqSubmit();
      }
    });
    
    // Clear answer when input changes
    faqQuestionInput.addEventListener('input', () => {
      if (faqQuestionInput.value.trim() === '') {
        showFaqMessage('Ask a question about session formats, Netherlands/international online availability, the request process, privacy, or contact information.');
      }
    });
    
    // Initialize with placeholder
    showFaqMessage('Ask a question about session formats, Netherlands/international online availability, the request process, privacy, or contact information.');
  }

  // Collect form data when inputs change
  if (wizardForm) {
    wizardForm.addEventListener('input', (e) => {
      const input = e.target;
      if (input.name) {
        formData[input.name] = input.value;
      }
      
      // Clear error when user types
      const errorElement = document.getElementById(`error-${input.name}`);
      if (errorElement) {
        errorElement.textContent = '';
      }
      
      // Update summary if on summary step
      if (currentWizardStep === 4) {
        updateSummary();
      }
    });
  }

  // Set min date for date picker to today
  const dateInput = document.querySelector('input[type="date"]');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  // ===== Initialize =====
  
  // Initialize navigation for mobile
  if (navToggle && navMenu) {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.setAttribute('aria-expanded', 'false');
  }
  
  // Initialize wizard as hidden
  if (wizardSection) {
    wizardSection.setAttribute('aria-hidden', 'true');
  }
  
  // Initialize overlay as hidden
  if (wizardOverlay) {
    wizardOverlay.hidden = true;
  }
  
  // Initialize success message as hidden
  if (wizardSuccess) {
    wizardSuccess.hidden = true;
  }
  
  // Log demo mode
  console.log('Josie Stargazer Demo initialized in DEMO MODE');
  console.log('No data is collected, stored, or transmitted.');
  console.log('All form data exists only in memory during the session.');

})();
