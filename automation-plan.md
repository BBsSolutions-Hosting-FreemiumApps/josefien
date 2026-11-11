# Automation Plan

This document describes the **future server-side architecture** for a production implementation of Josie Stargazer's website. **No real execution is performed in this demo.**

## Overview

The automation plan outlines how the demo's client-side functionality would be extended with server-side components to create a fully functional booking system. This is for documentation purposes only.

---

## Architecture Overview

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Client (Browser) │────▶│   Server (API)   │────▶│   Database      │
│   - HTML/CSS/JS   │◀────│   - Node.js/     │◀────│   - PostgreSQL   │
│   - Demo only     │     │     PHP/etc.     │     │   - MySQL       │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                                          │
                                          ▼
                                ┌─────────────────┐
                                │   External      │
                                │   Services      │
                                │   - Email       │
                                │   - Calendar    │
                                │   - Payment     │
                                └─────────────────┘
```

---

## Component 1: Request Validation

### Purpose
Validate session request submissions before processing.

### Implementation

#### Server-Side Validation
```javascript
// Example validation (Node.js/Express)
const { body, validationResult } = require('express-validator');

const validateRequest = [
  body('serviceType').isIn(['video-call', 'prerecorded', 'face-to-face', 'meditation']),
  body('name').trim().isLength({ min: 2, max: 100 }),
  body('email').isEmail().normalizeEmail(),
  body('timezone').isIn(getValidTimezones()),
  body('preferredDate').optional().isString(),
  body('preferredTime').optional().isString(),
  body('notes').optional().isLength({ max: 1000 }),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];
```

#### Client-Side Validation (Already in Demo)
- Real-time validation as user types
- Clear error messages
- Accessible error display

#### Security Considerations
- **Sanitization**: Clean all inputs to prevent XSS
- **Rate limiting**: Prevent abuse (see Component 5)
- **CSRF protection**: Prevent cross-site request forgery
- **CORS**: Configure properly if API is separate

---

## Component 2: Private Request Record

### Purpose
Store session requests in a database for Josie to review and confirm.

### Database Schema

#### Requests Table
```sql
CREATE TABLE requests (
  id SERIAL PRIMARY KEY,
  request_id UUID UNIQUE NOT NULL,
  service_type VARCHAR(50) NOT NULL,
  session_format TEXT,
  preferred_date TEXT,
  preferred_time TEXT,
  timezone VARCHAR(50) NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  notes TEXT,
  status VARCHAR(20) DEFAULT 'pending' NOT NULL, -- pending, confirmed, declined, completed
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  confirmed_at TIMESTAMP WITH TIME ZONE,
  confirmed_by VARCHAR(100),
  confirmation_notes TEXT
);

CREATE INDEX idx_requests_status ON requests(status);
CREATE INDEX idx_requests_created ON requests(created_at);
CREATE INDEX idx_requests_email ON requests(email);
```

#### Request Metadata Table
```sql
CREATE TABLE request_metadata (
  id SERIAL PRIMARY KEY,
  request_id UUID REFERENCES requests(request_id) ON DELETE CASCADE,
  ip_address INET,
  user_agent TEXT,
  referrer TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

### Data Flow

1. **Client submits form** → POST to `/api/requests`
2. **Server validates** input (Component 1)
3. **Server creates record** in database
4. **Server returns** success/failure to client
5. **Client shows** confirmation message

### Privacy Considerations
- **Minimal data**: Only collect what's necessary
- **Retention**: Define how long requests are stored (see Component 6)
- **Encryption**: Encrypt sensitive data at rest
- **Access control**: Restrict who can view request data

---

## Component 3: Owner Notification

### Purpose
Notify Josie when a new session request is submitted.

### Implementation Options

#### Option A: Email Notification
```javascript
// Example using Nodemailer
const nodemailer = require('nodemailer');

async function sendNotification(request) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const info = await transporter.sendMail({
    from: `"Josie Stargazer" <${process.env.NOTIFICATION_FROM}>`,
    to: process.env.NOTIFICATION_TO,
    subject: `New Session Request: ${request.service_type}`,
    text: formatRequestEmail(request),
    html: formatRequestEmailHTML(request)
  });

  return info;
}
```

#### Option B: Dashboard Notification
- Create admin dashboard for Josie
- Show new requests in real-time
- Allow filtering and searching

#### Option C: Mobile Notification
- Push notification to mobile app
- SMS notification
- Messaging app integration (Slack, etc.)

### Notification Content
```
Subject: New Session Request: Video Call Reading

Body:
New session request received:

Service: Video Call Reading
Name: [Name]
Email: [Email]
Preferred Date: [Date]
Preferred Time: [Time]
Timezone: [Timezone]
Notes: [Notes]

View in dashboard: [Dashboard URL]
Confirm: [Confirm URL]
Decline: [Decline URL]

This is an automated notification.
```

---

## Component 4: Timezone Handling

### Purpose
Properly handle timezone conversions for scheduling.

### Implementation

#### Timezone Library
```javascript
const { DateTime } = require('luxon');

// Parse user's preferred time in their timezone
const userTime = DateTime.fromFormat(
  `${request.preferredDate} ${request.preferredTime}`,
  'yyyy-MM-dd HH:mm',
  { zone: request.timezone }
);

// Convert to Josie's timezone (e.g., Europe/Amsterdam)
const josieTime = userTime.setZone('Europe/Amsterdam');

// Check if time is within business hours
const isBusinessHours = checkBusinessHours(josieTime);
```

#### Timezone Validation
```javascript
const validTimezones = [
  'UTC-12', 'UTC-11', 'UTC-10', 'UTC-9', 'UTC-8', 'UTC-7', 'UTC-6',
  'UTC-5', 'UTC-4', 'UTC-3', 'UTC-2', 'UTC-1', 'UTC+0', 'UTC+1',
  'UTC+2', 'UTC+3', 'UTC+4', 'UTC+5', 'UTC+5.5', 'UTC+6', 'UTC+7',
  'UTC+8', 'UTC+9', 'UTC+10', 'UTC+11', 'UTC+12', 'UTC+13', 'UTC+14'
];

function isValidTimezone(tz) {
  return validTimezones.includes(tz);
}
```

#### Scheduling Logic
```javascript
async function checkAvailability(request) {
  const { preferredDate, preferredTime, timezone, serviceType } = request;
  
  // Parse requested time
  const requestedTime = DateTime.fromFormat(
    `${preferredDate} ${preferredTime}`,
    'yyyy-MM-dd HH:mm',
    { zone: timezone }
  );
  
  // Convert to Josie's timezone
  const josieTime = requestedTime.setZone('Europe/Amsterdam');
  
  // Check against Josie's calendar
  const isAvailable = await checkCalendar(josieTime, serviceType);
  
  return {
    isAvailable,
    suggestedTimes: isAvailable ? [] : await findAlternativeTimes(josieTime, serviceType)
  };
}
```

---

## Component 5: Manual Appointment Confirmation

### Purpose
Allow Josie to manually review and confirm session requests.

### Admin Interface

#### Request List View
```
┌─────────────────────────────────────────────────────────────┐
│  Session Requests                                        [Refresh] │
├─────────────────────────────────────────────────────────────┤
│  Filters: [All ▼] [Date: All ▼] [Status: All ▼]            │
├─────────────────────────────────────────────────────────────┤
│  #   Date       Name    Service        Status    Actions    │
│  1   2026-11-10 John   Video Call     Pending   [View][✓] │
│  2   2026-11-09 Sarah   Face-to-Face  Confirmed [View][✗] │
│  3   2026-11-08 Mike    Meditation     Declined  [View]    │
└─────────────────────────────────────────────────────────────┘
```

#### Request Detail View
```
┌─────────────────────────────────────────────────────────────┐
│  Session Request #1                                        [Back] │
├─────────────────────────────────────────────────────────────┤
│  Service: Video Call Reading                              │
│  Format: -                                                │
│  Preferred Date: 2026-11-15                               │
│  Preferred Time: 10:00 AM                                 │
│  Timezone: UTC-5 (Eastern Time)                           │
│  Name: John Doe                                            │
│  Email: john@example.com                                  │
│  Notes: Prefer weekday mornings                           │
│  Status: Pending                                          │
│  Created: 2026-11-10 09:15:23 UTC                         │
├─────────────────────────────────────────────────────────────┤
│  Actions:                                                 │
│  [Confirm] [Decline] [Request Changes] [View Calendar]     │
└─────────────────────────────────────────────────────────────┘
```

#### Confirmation Flow
```javascript
// Server endpoint
app.post('/api/requests/:id/confirm', async (req, res) => {
  const { id } = req.params;
  const { notes, confirmedTime } = req.body;
  
  // Update request status
  await db.requests.update({
    status: 'confirmed',
    confirmed_at: new Date(),
    confirmed_by: req.user.id,
    confirmation_notes: notes
  }, { where: { request_id: id } });
  
  // Send confirmation to client
  await sendClientConfirmation(id, confirmedTime);
  
  // Send notification to Josie
  await sendConfirmationNotification(id);
  
  res.json({ success: true });
});
```

#### Client Confirmation Email
```
Subject: Your Session Request Has Been Confirmed

Dear [Name],

Your session request has been confirmed!

Service: [Service Type]
Date: [Confirmed Date]
Time: [Confirmed Time] (in your timezone: [Timezone])

Please note:
- This is a personal reflection session, not a guaranteed prediction
- No payment is required at this time
- You will receive a reminder 24 hours before your session

If you need to reschedule or have any questions, please reply to this email.

Best wishes,
Josie Stargazer
```

---

## Component 6: Deletion/Retention and Processor Review

### Purpose
Manage data retention and deletion in compliance with privacy regulations.

### Retention Policy

#### Request Data
| Data Type | Retention Period | Rationale |
|-----------|------------------|-----------|
| Pending requests | 30 days | Allow time for Josie to respond |
| Confirmed requests | 2 years | Business records, tax purposes |
| Declined requests | 30 days | No business value after response |
| Completed requests | 2 years | Business records, tax purposes |

#### Logs
| Log Type | Retention Period | Rationale |
|----------|------------------|-----------|
| Access logs | 90 days | Security monitoring |
| Error logs | 30 days | Debugging |
| Audit logs | 1 year | Compliance |

### Implementation

#### Automatic Deletion
```javascript
// Scheduled job (runs daily)
async function cleanupOldRequests() {
  const now = new Date();
  
  // Delete pending requests older than 30 days
  await db.requests.destroy({
    where: {
      status: 'pending',
      created_at: { [Op.lt]: subtractDays(now, 30) }
    }
  });
  
  // Delete declined requests older than 30 days
  await db.requests.destroy({
    where: {
      status: 'declined',
      created_at: { [Op.lt]: subtractDays(now, 30) }
    }
  });
  
  // Delete completed requests older than 2 years
  await db.requests.destroy({
    where: {
      status: 'completed',
      created_at: { [Op.lt]: subtractDays(now, 730) }
    }
  });
}
```

#### Manual Deletion
```javascript
// API endpoint for manual deletion
app.delete('/api/requests/:id', async (req, res) => {
  const { id } = req.params;
  
  // Verify user has permission
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ error: 'Unauthorized' });
  }
  
  // Delete request and metadata
  await db.sequelize.transaction(async (t) => {
    await db.request_metadata.destroy({
      where: { request_id: id },
      transaction: t
    });
    await db.requests.destroy({
      where: { request_id: id },
      transaction: t
    });
  });
  
  res.json({ success: true });
});
```

### Processor Review

#### Current Processors (Demo)
- **None**: This demo uses no external processors

#### Future Processors (Production)
| Processor | Purpose | Data Shared | Legal Basis |
|-----------|---------|-------------|-------------|
| Email Service | Send notifications | Email content, recipient | Contract performance |
| Calendar Service | Availability checking | Date/time, service type | Contract performance |
| Payment Processor | Payment handling | Payment details | Contract performance |
| Analytics | Usage tracking | Anonymized usage data | Consent |

#### Processor Requirements
1. **Data Processing Agreement (DPA)**: Required for all processors handling personal data
2. **Privacy Policy Update**: Must disclose all processors
3. **Consent Management**: For processors requiring consent
4. **Data Subject Rights**: Ensure processors support deletion, access, etc.
5. **International Transfers**: Verify adequacy or implement safeguards

---

## Component 7: Anti-Spam and Rate Limiting

### Purpose
Prevent abuse of the request form.

### Implementation

#### Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

// Limit to 5 requests per hour per IP
const requestLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: 'Too many requests from this IP, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply to request endpoint
app.post('/api/requests', requestLimiter, validateRequest, createRequest);
```

#### CAPTCHA
```javascript
// Using reCAPTCHA v3
const recaptcha = require('express-recaptcha');

const recaptchaMiddleware = new recaptcha.RecaptchaV3(
  process.env.RECAPTCHA_SITE_KEY,
  process.env.RECAPTCHA_SECRET_KEY,
  { callback: 'recaptchaCallback' }
);

app.post('/api/requests', recaptchaMiddleware, (req, res, next) => {
  if (!req.recaptcha.error) {
    return next();
  }
  res.status(400).json({ error: 'CAPTCHA verification failed' });
});
```

#### Honeypot
```javascript
// Add honeypot field to form
app.post('/api/requests', (req, res, next) => {
  if (req.body.honeypot && req.body.honeypot.trim()) {
    // Bot detected - return success but don't process
    return res.json({ success: true });
  }
  next();
});
```

#### Spam Detection
```javascript
function isSpam(request) {
  const spamPatterns = [
    /http:\/\//i,
    /www\./i,
    /\.com/i,
    /\.net/i,
    /viagra/i,
    /pharmacy/i,
    /casino/i
  ];
  
  const fields = [
    request.name,
    request.email,
    request.notes,
    request.sessionFormat
  ];
  
  return fields.some(field => 
    field && spamPatterns.some(pattern => pattern.test(field))
  );
}
```

---

## Component 8: Future AI FAQ Integration

### Purpose
Enhance the FAQ widget with AI-powered responses (disabled by default).

### Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Client         │────▶│   Server         │────▶│   AI Service    │
│   - FAQ Widget   │◀────│   - API Endpoint │◀────│   - LLM API      │
│   - Local KB     │     │   - Cache        │     │   - Embeddings   │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### Implementation

#### Server-Side AI Handler
```javascript
// DISABLED BY DEFAULT
const AI_ENABLED = process.env.AI_FAQ_ENABLED === 'true';

async function handleAIQuestion(question) {
  if (!AI_ENABLED) {
    return getLocalAnswer(question); // Fall back to local KB
  }
  
  // Check cache first
  const cached = await getCachedAnswer(question);
  if (cached) {
    return cached;
  }
  
  // Get AI response
  const response = await callAIService(question);
  
  // Validate response (safety check)
  if (!isSafeResponse(response)) {
    return getLocalAnswer(question);
  }
  
  // Cache response
  await cacheAnswer(question, response);
  
  return response;
}

function isSafeResponse(response) {
  const unsafePatterns = [
    /prediction/i,
    /guarantee/i,
    /cure/i,
    /medical/i,
    /legal/i,
    /financial/i,
    /another person's feelings/i
  ];
  
  return !unsafePatterns.some(pattern => pattern.test(response));
}
```

#### AI Service Integration
```javascript
// Example using OpenAI API
async function callAIService(question) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are a helpful assistant for Josie Stargazer's readings and meditation services. 
          Answer only questions about service formats, availability, the request process, privacy, and contact information.
          Never generate card readings, predictions, medical/legal/financial advice, claims about another person's feelings, 
          or recommendations to purchase more sessions.
          If you cannot answer, say "Please ask Josie directly so she can confirm."`
        },
        { role: 'user', content: question }
      ],
      temperature: 0.3,
      max_tokens: 200
    })
  });
  
  const data = await response.json();
  return data.choices[0].message.content;
}
```

#### Environment Variables
```bash
# Required for AI integration
AI_FAQ_ENABLED=false  # DISABLED BY DEFAULT
OPENAI_API_KEY=       # Only in server environment
AI_MODEL=gpt-4       # Model to use
AI_MAX_TOKENS=200    # Response length limit
AI_TEMPERATURE=0.3   # Creativity level
```

### Safety Considerations
1. **Disabled by default**: AI FAQ is off unless explicitly enabled
2. **Server-side only**: API keys never in client-side JavaScript
3. **Response validation**: All AI responses are checked for safety
4. **Fallback**: Always falls back to local knowledge base
5. **No personal data**: AI does not receive or store personal information
6. **Rate limiting**: AI API calls are rate-limited

---

## Component 9: Newsletter/Reminder Automation

### Purpose
Send reminders and newsletters (requires separate scope and permission).

### Important Note
**This requires separate scope and appropriate permission.** Do not implement without explicit consent from users.

### Implementation (If Enabled)

#### Consent Collection
```html
<!-- In the request form -->
<div class="form-group">
  <label class="checkbox-label">
    <input type="checkbox" name="newsletterConsent" value="true">
    <span class="checkbox-custom"></span>
    <span class="checkbox-text">Subscribe to occasional newsletters and reminders</span>
  </label>
  <span class="field-hint">Optional. You can unsubscribe at any time.</span>
</div>
```

#### Reminder System
```javascript
// Scheduled job to send reminders
async function sendReminders() {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  // Find confirmed sessions for tomorrow
  const sessions = await db.requests.findAll({
    where: {
      status: 'confirmed',
      confirmed_at: {
        [Op.gte]: now,
        [Op.lt]: tomorrow
      }
    }
  });
  
  // Send reminder for each
  for (const session of sessions) {
    await sendReminderEmail(session);
  }
}
```

#### Newsletter System
```javascript
// Newsletter sending
async function sendNewsletter(newsletter) {
  const subscribers = await db.subscribers.findAll({
    where: { subscribed: true }
  });
  
  for (const subscriber of subscribers) {
    await sendNewsletterEmail(subscriber.email, newsletter);
    
    // Rate limit to avoid spam
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}
```

---

## Security Architecture

### Data Protection
1. **HTTPS**: All communications encrypted with TLS
2. **Input Validation**: All inputs validated and sanitized
3. **Output Encoding**: All outputs properly encoded
4. **CSRF Protection**: Tokens for all state-changing requests
5. **CORS**: Properly configured for API access
6. **Rate Limiting**: Prevent abuse
7. **Authentication**: Secure admin access
8. **Authorization**: Proper permission checks

### Privacy by Design
1. **Data Minimization**: Only collect necessary data
2. **Purpose Limitation**: Data used only for stated purposes
3. **Storage Limitation**: Data deleted when no longer needed
4. **Security**: Appropriate technical and organizational measures
5. **Transparency**: Clear privacy policy
6. **User Rights**: Support for access, correction, deletion

---

## Deployment Architecture

### Development
```
┌─────────────────┐
│   Local Machine  │
│   - Code         │
│   - Tests        │
│   - Local DB     │
└─────────────────┘
```

### Staging
```
┌─────────────────┐
│   Staging Server │
│   - Test DB      │
│   - Preview      │
│   - QA           │
└─────────────────┘
```

### Production
```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Web Server     │────▶│   App Server     │────▶│   Database       │
│   - Nginx/Apache │     │   - Node.js/PHP   │     │   - PostgreSQL   │
│   - Static files │     │   - API           │     │   - Backups      │
│   - SSL          │     └─────────────────┘     └─────────────────┘
└─────────────────┘              │
                                 ▼
                        ┌─────────────────┐
                        │   External      │
                        │   Services      │
                        └─────────────────┘
```

---

## Monitoring and Maintenance

### Monitoring
- **Uptime monitoring**: Check site availability
- **Error tracking**: Monitor for JavaScript and server errors
- **Performance monitoring**: Track response times and resource usage
- **Security monitoring**: Watch for suspicious activity

### Maintenance
- **Regular updates**: Keep dependencies up to date
- **Backup testing**: Regularly test backup restoration
- **Security patches**: Apply security updates promptly
- **Performance optimization**: Monitor and optimize as needed

---

## Cost Considerations

| Component | Estimated Monthly Cost | Notes |
|-----------|------------------------|-------|
| Hosting | $5-50 | Shared VPS or managed hosting |
| Domain | $10-20 | Annual cost |
| Database | $0-50 | Included with hosting or separate |
| Email Service | $0-20 | Transactional email |
| Calendar Service | $0-10 | Google Calendar API, etc. |
| Payment Processing | 2-3% | Per transaction |
| AI Service | $0-100 | If AI FAQ is enabled |
| Backups | $0-20 | Cloud storage |
| **Total** | **$15-200** | Varies by needs |

---

## Conclusion

This automation plan provides a comprehensive architecture for extending the demo into a production-ready system. **No real execution is performed in this demo.** Each component should be:

1. **Reviewed** for suitability and compliance
2. **Tested** thoroughly before deployment
3. **Secured** with appropriate measures
4. **Monitored** in production
5. **Maintained** regularly

The demo remains fully functional as a standalone, static demonstration without any of these server-side components.
