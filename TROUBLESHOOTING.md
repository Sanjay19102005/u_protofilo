## 🐛 Quick Troubleshooting Guide

### ❌ Resume Download Not Working

**Error:** "File not found" or 404 error

**Quick Fixes:**
1. Check file exists at `/public/sanjay__Resume.pdf`
   ```bash
   ls public/  # Should show: sanjay__Resume.pdf
   ```

2. Clear browser cache (Ctrl+Shift+Delete)

3. Check `src/data/resume.ts`:
   ```typescript
   export const RESUME_PDF_PATH = '/sanjay__Resume.pdf'  // ✅ Correct
   ```

4. Restart dev server:
   ```bash
   npm run dev
   ```

---

### ❌ Email Not Sending

**Error:** "Error sending email" or form freezes

**Quick Fixes:**

1. Check EmailJS is configured in `src/data/emailService.ts`:
   ```typescript
   const SERVICE_ID = 'service_portfolio'  // ✅ Must not be placeholder
   const TEMPLATE_ID = 'template_contact'  // ✅ Must not be placeholder
   const PUBLIC_KEY = 'YOUR_PUBLIC_KEY'    // ❌ Fix this if placeholder
   ```

2. Verify credentials are correct:
   - Go to [emailjs.com](https://www.emailjs.com/)
   - Check Dashboard > Account > API Keys
   - Copy correct keys and update code

3. Check browser console for errors:
   - Open DevTools (F12)
   - Go to Console tab
   - Look for EmailJS error messages

4. Test with a simple email first:
   - Use a basic text message
   - Verify email is received

5. Check spam folder if email sent but not in inbox

---

### ❌ Form Validation Not Working

**Error:** "Please fill in all fields" appears even when filled

**Quick Fixes:**

1. Check all fields are filled:
   - Name (required, non-empty)
   - Email (required, valid format with @)
   - Phone (required, 10+ digits)
   - Message (required, 10+ characters)

2. Email must contain @ symbol:
   ```
   ✅ john@example.com
   ❌ johnexample.com
   ❌ john@
   ```

3. Phone must have at least 10 digits:
   ```
   ✅ 9944547321
   ✅ +91-9944547321
   ❌ 123
   ❌ 99445
   ```

4. Message must be at least 10 characters:
   ```
   ✅ "Hello, I'm interested"  (20 chars)
   ❌ "Hi there"              (8 chars)
   ```

---

### ❌ Console Errors Appear

**Error:** "Cannot find module" or "Uncaught TypeError"

**Quick Fixes:**

1. Reinstall dependencies:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Clear Vite cache:
   ```bash
   rm -rf .vite dist
   npm run dev
   ```

3. Check TypeScript errors:
   ```bash
   npx tsc --noEmit
   ```

4. Restart development server (CTRL+C, then `npm run dev`)

---

### ❌ Build Fails

**Error:** "Build failed" or tsc errors

**Quick Fixes:**

1. Check TypeScript compilation:
   ```bash
   npx tsc --noEmit
   ```

2. Fix import paths (case-sensitive on Linux/Mac):
   ```
   ✅ import Hero from './components/Hero'
   ❌ import Hero from './components/hero'
   ```

3. Clear and rebuild:
   ```bash
   rm -rf dist node_modules
   npm install
   npm run build
   ```

---

### ❌ Styling Issues (Layout Broken)

**Error:** Layout broken, overlapping elements

**Quick Fixes:**

1. Clear CSS cache:
   ```bash
   rm -rf .vite
   npm run dev
   ```

2. Check Tailwind is loaded:
   - Open DevTools > Styles tab
   - Should see Tailwind classes applied

3. Verify index.css is imported in main.tsx:
   ```typescript
   import './index.css'  // ✅ Required
   ```

4. Hard refresh browser: Ctrl+Shift+R (or Cmd+Shift+R on Mac)

---

### ❌ Mobile/Responsive Issues

**Error:** Layout broken on mobile, horizontal scroll

**Quick Fixes:**

1. Check viewport meta tag in `index.html`:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```

2. Test with DevTools device emulation:
   - F12 > Click device icon > Select device

3. Check for overflow:
   ```css
   /* Fix in index.css or component */
   overflow-x: hidden;
   ```

4. Use responsive Tailwind classes:
   ```jsx
   <div className="text-sm sm:text-base md:text-lg lg:text-xl">
     Responsive text
   </div>
   ```

---

### ✅ Performance Issues

**Issue:** Site feels slow, animations stuttering

**Quick Fixes:**

1. Check Chrome DevTools Performance:
   - F12 > Performance > Record > Reload > Stop
   - Look for long tasks or main thread blocking

2. Disable animations for testing:
   ```jsx
   <motion.div animate={false}>  // Disable for testing
   ```

3. Check CPU usage in DevTools

4. Profile with Lighthouse:
   - F12 > Lighthouse > Generate report
   - Follow recommendations

---

### 📞 Need More Help?

If none of these solutions work:

1. Check [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions
2. Review [AUDIT_REPORT.md](./AUDIT_REPORT.md) for known issues
3. Check browser console for specific error messages
4. Verify all files are in correct locations
5. Ensure Node.js version is >= 16.0.0

**Developer Contact:**
- Email: sanjayraj19.2005@gmail.com
- Phone: +91-9944547321
- LinkedIn: [Sanjay S](https://www.linkedin.com/in/sanjay-s-3116a8296)

---

**Last Updated:** January 9, 2026
