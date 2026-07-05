import emailjs from '@emailjs/browser'

// Initialize EmailJS with your public key
// ⚠️ IMPORTANT: Replace these with your actual EmailJS credentials
const SERVICE_ID = 'service_portfolio' // Replace with your EmailJS service ID
const TEMPLATE_ID = 'template_contact' // Replace with your EmailJS template ID
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key

// Initialize EmailJS (if public key is configured)
if (PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
  emailjs.init(PUBLIC_KEY)
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

export async function sendContactEmail(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  try {
    // Check if EmailJS is properly configured
    if (PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
      throw new Error('EmailJS not configured. Please set up your credentials in emailService.ts')
    }

    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      from_name: data.name,
      from_email: data.email,
      phone: data.phone,
      message: data.message,
      reply_to: data.email,
      to_email: 'sanjayraj19.2005@gmail.com', // Your email
      timestamp: new Date().toLocaleString(),
    })

    if (response.status === 200) {
      return {
        success: true,
        message: 'Email sent successfully! I\'ll get back to you soon.',
      }
    }
    throw new Error('Failed to send email')
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An error occurred while sending email'
    console.error('Email service error:', errorMessage)
    return {
      success: false,
      message: `Error: ${errorMessage}. You can also reach me via WhatsApp.`,
    }
  }
}

/**
 * EmailJS Setup Instructions:
 * 1. Visit https://www.emailjs.com/
 * 2. Sign up and create an account
 * 3. Add an email service (Gmail, Outlook, etc.)
 * 4. Create an email template with these variables:
 *    - {{from_name}}
 *    - {{from_email}}
 *    - {{phone}}
 *    - {{message}}
 *    - {{timestamp}}
 * 5. Get your Service ID, Template ID, and Public Key
 * 6. Replace the constants at the top of this file
 *
 * Alternatively, use free-tier EmailJS (limited to 200 emails/month)
 */
