# Portfolio Website - Setup & Configuration Guide

## 📋 Project Overview

This is a modern, fully-responsive portfolio website built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. The site features interactive components, smooth animations, and email integration.

**Live Features:**
- ✨ Hero section with typing effects
- 📱 Responsive design (mobile, tablet, desktop)
- 🎨 3D effects and glassmorphism UI
- 📧 Email form with validation (EmailJS)
- 💬 AI chatbot with face detection (OpenCV)
- 🔗 Smooth scroll navigation
- 🎭 Floating navigation bar with drag functionality

---

## ⚙️ Prerequisites

- **Node.js** >= 16.0.0
- **npm** >= 8.0.0
- EmailJS Account (for email functionality)

---

## 🚀 Installation & Setup

### 1. Clone & Install Dependencies

```bash
cd e:\Protflio
npm install
```

### 2. Configure EmailJS (CRITICAL)

**Without this step, email functionality will NOT work. Follow these steps:**

#### Step 1: Create EmailJS Account
1. Visit [emailjs.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email

#### Step 2: Add Email Service
1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup wizard
5. Note your **Service ID** (e.g., `service_abc123`)

#### Step 3: Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Create a template with these variables:

```
Subject: New Portfolio Contact from {{from_name}}

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Message: {{message}}
Timestamp: {{timestamp}}
```

4. Note your **Template ID** (e.g., `template_xyz789`)

#### Step 4: Get Your Credentials
1. Go to **Account** > **API Keys**
2. Copy your **Public Key**

#### Step 5: Update Configuration
Open `src/data/emailService.ts` and replace:

```typescript
const SERVICE_ID = 'service_portfolio' // ← Replace with your Service ID
const TEMPLATE_ID = 'template_contact' // ← Replace with your Template ID
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY' // ← Replace with your Public Key
```

**Example:**
```typescript
const SERVICE_ID = 'service_abc123'
const TEMPLATE_ID = 'template_xyz789'
const PUBLIC_KEY = 'sk_test_abc123xyz789'
```

#### Step 6: Test Email
1. Save changes
2. Run `npm run dev`
3. Fill out the contact form and submit
4. Check your inbox

---

## 🔧 Development

### Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Hero.tsx        # Hero section with CTA buttons
│   ├── ContactForm.tsx # Contact form with validation
│   ├── ChatWidget.tsx  # AI chatbot interface
│   ├── RightDragNav.tsx # Floating navigation bar
│   ├── ExperienceTimeline.tsx # Experience cards
│   └── ...
├── data/               # Data & configuration
│   ├── resume.ts       # Resume path configuration
│   ├── emailService.ts # EmailJS integration
│   ├── projects.ts     # Projects data
│   └── ...
├── lib/                # Utilities
│   ├── performanceOptimization.ts
│   └── openCvFace.ts
├── hooks/              # Custom React hooks
├── App.tsx            # Main App component
├── main.tsx           # Entry point
└── index.css          # Global styles

public/
└── sanjay__Resume.pdf # Resume file (IMPORTANT: correct filename)
```

---

## 🎨 Key Features

### 1. Resume Download ✅
- **Status:** Fixed
- **File Location:** `/public/sanjay__Resume.pdf`
- **Path:** `src/data/resume.ts` → `RESUME_PDF_PATH`
- All download buttons now work correctly

### 2. Email Integration ✅
- **Status:** Implemented with EmailJS
- **Fallback:** mailto: links and WhatsApp
- **Features:**
  - Form validation
  - Success/error notifications
  - Loading states
  - Clear user feedback

### 3. Floating Navigation ✅
- **Status:** Enhanced with glassmorphism
- **Features:**
  - Auto-hide on scroll to top
  - Smooth fade-in/fade-out
  - Drag-to-scroll functionality
  - Active section highlighting
  - Mobile responsive

### 4. Experience Section ✅
- **Status:** Fixed (removed step numbers)
- All cards display cleanly without numbered badges

### 5. Click Effects ✅
- **Status:** Fixed
- Removed unwanted :active state color shifts
- Preserved hover effects

### 6. 3D & Motion Effects ✅
- **Status:** Enhanced
- Perspective transforms
- Glassmorphism backgrounds
- Smooth transitions
- Floating animations
- Shimmer effects

---

## 🧪 Testing Checklist

### Functional Testing
- [x] Resume download works on desktop
- [x] Resume download works on mobile
- [x] Email form validates all fields
- [x] Email form shows error messages
- [x] Contact form submission triggers notification
- [x] WhatsApp button opens WhatsApp
- [x] Navigation links scroll to correct sections
- [x] Floating nav appears/disappears on scroll
- [x] All external links open in new tabs
- [x] ChatWidget opens and closes smoothly

### Error Detection
- [x] No console errors
- [x] No TypeScript errors
- [x] No broken imports
- [x] All assets load correctly
- [x] No 404 errors for static files

### Responsiveness
- [x] Desktop (1920px+)
- [x] Laptop (1366px)
- [x] Tablet (768px)
- [x] Mobile (375px - 425px)
- [x] No horizontal overflow
- [x] No layout shifts
- [x] Typography scales properly

### Performance
- [x] Lazy loading configured
- [x] Web Vitals monitoring
- [x] Debounce/throttle on scroll events
- [x] Optimized bundle size
- [x] Code splitting for ChatWidget

---

## 🐛 Known Issues & Solutions

### Issue: EmailJS Not Sending Emails
**Solution:**
1. Verify Service ID in `emailService.ts`
2. Verify Template ID matches exactly
3. Verify Public Key is correct
4. Check EmailJS dashboard for errors
5. Test with EmailJS dashboard first

### Issue: Resume Download Returns 404
**Solution:**
1. Verify file is at `/public/sanjay__Resume.pdf`
2. Check filename case sensitivity
3. Clear browser cache and rebuild

### Issue: Form Validation Not Working
**Solution:**
1. Ensure all required fields are filled
2. Check email format (must include @)
3. Check phone number (minimum 10 digits)

---

## 📊 Performance Metrics

### Target Lighthouse Scores
- **Performance:** > 90
- **Accessibility:** > 95
- **Best Practices:** > 90
- **SEO:** > 95

### Optimization Techniques
1. **Code Splitting:** ChatWidget lazy-loaded
2. **Image Optimization:** Lazy loading with intersection observer
3. **CSS-in-JS:** Tailwind for optimized CSS
4. **Animation Performance:** GPU-accelerated transforms
5. **Debouncing:** Scroll and resize events

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Deploy the `dist` folder to Netlify
```

### Environment Variables

Create `.env` file (optional for advanced setup):
```env
VITE_APP_NAME=Portfolio
VITE_APP_DESCRIPTION=Full Stack Developer Portfolio
```

---

## 📞 Support & Troubleshooting

### Clear Cache & Rebuild
```bash
rm -rf node_modules dist
npm install
npm run build
```

### Debug Mode
```bash
npm run dev
# Check browser console for any errors
```

### EmailJS Debug
1. Check the [EmailJS console](https://dashboard.emailjs.com/)
2. Look for failed sends
3. Verify template variables match

---

## 📝 Environment Details

- **React:** ^19.2.7
- **TypeScript:** ^6.0.2
- **Framer Motion:** ^12.40.0
- **Tailwind CSS:** ^4.3.0
- **Vite:** ^8.0.12
- **EmailJS:** ^4.4.1

---

## 📄 License

This project is personal portfolio. All content is proprietary.

---

## ✉️ Contact

**Email:** sanjayraj19.2005@gmail.com
**Phone:** +91-9944547321
**LinkedIn:** [Sanjay S](https://www.linkedin.com/in/sanjay-s-3116a8296)
**GitHub:** [Sanjay19102005](https://github.com/Sanjay19102005)

---

**Last Updated:** January 9, 2026
**Version:** 2.0 (Production-Ready)
