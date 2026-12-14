// POST /api/contact
// Emails the message from the Contact page to the site owner.
import nodemailer from 'nodemailer'
import { readString } from '../utils/validate'

// Keep this list in sync with `subjects` in app/pages/contact.vue
const SUBJECTS = ['General Question', 'Collaboration', 'Report an Issue', 'Feedback']

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Newlines in a header (subject, name) could be used to inject extra email headers
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // Spam trap: real people never fill this hidden field. Pretend it worked so bots do not retry.
  if (readString(body?.website, 200, 'Website')) {
    return { ok: true }
  }

  const name = oneLine(readString(body?.name, 100, 'Name'))
  const email = readString(body?.email, 254, 'Email').toLowerCase()
  const subject = readString(body?.subject, 100, 'Subject')
  const message = readString(body?.message, 1000, 'Message')

  if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
    throw createError({ statusCode: 400, statusMessage: 'Please check the details and try again.' })
  }
  if (!SUBJECTS.includes(subject)) {
    throw createError({ statusCode: 400, statusMessage: 'Please choose a valid subject.' })
  }

  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!user || !pass) {
    console.error('SMTP_USER or SMTP_PASS is missing in the environment variables.')
    throw createError({ statusCode: 500, statusMessage: 'Email service is not configured.' })
  }

  const port = Number(process.env.SMTP_PORT || 465)
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user, pass },
  })

  // Messages arrive in this inbox (defaults to the same Gmail account that sends them)
  const to = process.env.CONTACT_TO || user

  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM || `GeoShield <${user}>`,
      to,
      replyTo: `${name.replace(/["<>]/g, '')} <${email}>`, // pressing "Reply" answers the visitor
      subject: `[GeoShield Contact] ${subject} - ${name}`,
      text: `New message from the GeoShield contact form\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:24px;color:#0f172a">
          <h2 style="margin:0 0 16px">Geo<span style="color:#0d9488">Shield</span> contact form</h2>
          <p><b>Name:</b> ${escapeHtml(name)}</p>
          <p><b>Email:</b> ${escapeHtml(email)}</p>
          <p><b>Subject:</b> ${escapeHtml(subject)}</p>
          <p style="white-space:pre-wrap;border-left:3px solid #0d9488;padding-left:12px;margin-top:16px">${escapeHtml(message)}</p>
        </div>`,
    })
  } catch (error) {
    // The real reason (wrong app password etc.) goes to the server log only
    console.error('Failed to send contact email:', error)
    throw createError({
      statusCode: 502,
      statusMessage: 'We could not send your message. Please try again in a moment.',
    })
  }

  return { ok: true }
})