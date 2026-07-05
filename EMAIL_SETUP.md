# 📧 Email Setup Guide - Complete Instructions

## Your Email
**Recipient Email:** `sanjayraj19.2005@gmail.com`

---

## Step 1: Create EmailJS Account

1. Go to **https://www.emailjs.com/**
2. Click **Sign Up** (top right)
3. Create account with email and password
4. Verify your email
5. Log in to dashboard

---

## Step 2: Add Gmail Service

### 2.1 Add Service
1. Go to **Email Services** (left menu)
2. Click **Add Service**
3. Select **Gmail**
4. Click **Connect with Gmail**
5. Authorize EmailJS to access your Gmail
6. Select the Gmail account: `sanjayraj19.2005@gmail.com`
7. Click **Create Service**
8. Copy the **Service ID** (looks like: `service_abc123xyz`)

### 2.2 Note Down Service ID
```
SERVICE_ID = "service_abc123xyz"  ← Copy this
```

---

## Step 3: Create Email Template

1. Go to **Email Templates** (left menu)
2. Click **Create New Template**
3. Name it: `portfolio_contact` (or any name you prefer)
4. Set **Subject:** `New Portfolio Inquiry from {{from_name}}`

### 3.1 Template HTML Content

Replace the email content with:

```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #f4f4f4; }
    .container { max-width: 600px; margin: 20px auto; background: white; padding: 30px; border-radius: 10px; }
    .header { border-bottom: 3px solid #06b6d4; padding-bottom: 15px; margin-bottom: 20px; }
    .header h2 { color: #06b6d4; margin: 0; }
    .info { margin: 15px 0; }
    .label { font-weight: bold; color: #333; }
    .value { color: #666; margin-top: 5px; }
    .message-box { background: #f9f9f9; padding: 15px; border-left: 4px solid #06b6d4; margin: 20px 0; }
    .footer { border-top: 1px solid #eee; margin-top: 20px; padding-top: 15px; font-size: 12px; color: #999; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>📩 New Portfolio Contact</h2>
    </div>
    
    <div class="info">
      <div class="label">From:</div>
      <div class="value">{{from_name}}</div>
    </div>
    
    <div class="info">
      <div class="label">Email:</div>
      <div class="value">{{from_email}}</div>
    </div>
    
    <div class="info">
      <div class="label">Phone:</div>
      <div class="value">{{phone}}</div>
    </div>
    
    <div class="message-box">
      <div class="label">Message:</div>
      <div class="value">{{message}}</div>
    </div>
    
    <div class="footer">
      <p>Sent: {{timestamp}}</p>
    </div>
  </div>
</body>
</html>
```

4. Click **Save Template**
5. Copy the **Template ID** (shown on the template page)

### 3.2 Note Down Template ID
```
TEMPLATE_ID = "template_abc123xyz"  ← Copy this
```

---

## Step 4: Get Your Public Key

1. Go to **Account** (top right profile icon)
2. Click **API Keys**
3. Copy the **Public Key** (starts with `emailjs_`)

### 4.1 Note Down Public Key
```
PUBLIC_KEY = "emailjs_abc123xyz..."  ← Copy this
```

---

## Step 5: Update Your Code

### 5.1 Open File
`src/data/emailService.ts`

### 5.2 Replace These Lines (at the top):

**BEFORE:**
```typescript
const SERVICE_ID = 'service_portfolio'      // Replace with your EmailJS service ID
const TEMPLATE_ID = 'template_contact'      // Replace with your EmailJS template ID
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY'        // Replace with your EmailJS public key
```

**AFTER:**
```typescript
const SERVICE_ID = 'service_xxx...'         // Your actual Service ID
const TEMPLATE_ID = 'template_xxx...'       // Your actual Template ID
const PUBLIC_KEY = 'emailjs_xxx...'         // Your actual Public Key
```

Example with real values:
```typescript
const SERVICE_ID = 'service_gmail_2025'
const TEMPLATE_ID = 'template_portfolio_contact'
const PUBLIC_KEY = 'emailjs_a1b2c3d4e5f6g7h8i9j0'
```

---

## Step 6: Test Your Setup

1. Open your portfolio website
2. Scroll to **Contact Section**
3. Fill in the form:
   - Name: `Test User`
   - Email: `test@example.com`
   - Phone: `1234567890`
   - Message: `This is a test message`
4. Click **Email** button
5. Check `sanjayraj19.2005@gmail.com` inbox

✅ **Success!** You should receive the email within 1-2 seconds.

---

## Step 7: Optional - Add Environment Variables (Recommended for Security)

### 7.1 Create `.env` file in project root

```env
VITE_EMAILJS_SERVICE_ID=service_xxx...
VITE_EMAILJS_TEMPLATE_ID=template_xxx...
VITE_EMAILJS_PUBLIC_KEY=emailjs_xxx...
```

### 7.2 Update `src/data/emailService.ts`

Replace the top section with:

```typescript
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_portfolio'
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_contact'
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
```

### 7.3 Add `.env` to `.gitignore`

```bash
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore
```

---

## Troubleshooting

### ❌ "Email sent but not received"
- Check **Spam/Junk folder** in Gmail
- Verify **Template ID** is correct
- Ensure **Gmail service is connected** in EmailJS

### ❌ "Failed to resolve import @emailjs/browser"
- Run: `npm install @emailjs/browser`

### ❌ "PUBLIC_KEY not configured"
- You haven't replaced the placeholder yet
- Follow **Step 5** above

### ❌ "Template variables not replaced"
- Ensure template has these variables: `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{message}}`, `{{timestamp}}`

### ❌ "400/403 Error"
- Check if Service ID and Template ID match exactly
- Verify Public Key is correct

---

## Features Included

✅ **Auto-validated form** - Name, email format, phone digits, message length  
✅ **Loading spinner** - Shows while email is sending  
✅ **Success notification** - Confirms email sent  
✅ **Error handling** - Fallback to WhatsApp if email fails  
✅ **Real-time validation** - Error messages clear on input change  

---

## Email Delivery Destinations

📧 **Contact Form Email** → `sanjayraj19.2005@gmail.com`  
💬 **WhatsApp Fallback** → Available in form if email fails  
🔄 **Reply-To** → Automatically set to sender's email

---

## Free Tier Limits

- ✅ **200 emails/month** (free tier)
- ✅ **Unlimited recipients**
- ✅ **Full features**

For more emails, upgrade to paid plan.

---

## Next Steps

1. ✅ Create EmailJS account
2. ✅ Add Gmail service
3. ✅ Create email template
4. ✅ Get Service ID, Template ID, Public Key
5. ✅ Update `src/data/emailService.ts`
6. ✅ Test contact form
7. ✅ Deploy website

**All set!** 🚀 Your contact form is ready to receive messages.
