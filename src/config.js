// ===== Site settings =====
// WhatsApp: country code + number, digits only, e.g. "919876543210".
// While empty, the floating button scrolls to the contact form instead.
export const WHATSAPP_NUMBER = '919699137426'
export const WHATSAPP_TEXT = "Hi Spendora, I'd like to know more about the Profit Leak Audit."

export const CONTACT_EMAIL = 'growth@spendora.me'
export const CONTACT_PHONE = '+91 96991 37426'
export const CONTACT_PHONE_HREF = 'tel:' + CONTACT_PHONE.replace(/\s/g, '')

// ===== Analytics (Cloudflare Web Analytics, free, no cookies) =====
// Paste the token from Cloudflare dashboard > Analytics & Logs > Web Analytics > Add site
// (the value of "token" in the snippet it shows). While empty, no analytics load.
export const CF_ANALYTICS_TOKEN = 'd1a520a7b844434a8f6a18014e95f93c'

// ===== Contact form backend (Formspree) =====
// Paste the form id from https://formspree.io (the part after /f/, e.g. "xyzabcd").
// While empty, the form falls back to opening a prefilled email.
// Before setting it, update src/LegalPage.jsx: the privacy policy says the form only opens an
// email app, and lists every provider that receives enquiry data.
export const FORMSPREE_ID = ''
