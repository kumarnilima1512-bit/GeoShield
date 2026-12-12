// Helpers for email OTP (one-time password) verification during sign up.
import { randomInt } from 'node:crypto'
import { resolveMx } from 'node:dns/promises'
import nodemailer from 'nodemailer'

export const OTP_TTL_MS = 10 * 60 * 1000 // a code is valid for 10 minutes
export const OTP_RESEND_SECONDS = 60 // minimum wait between two codes
export const OTP_MAX_ATTEMPTS = 5 // wrong guesses allowed per code
// Marks a PendingSignup row as a password reset (instead of a sign up or Google sign-in)
export const RESET_MARKER = '__password_reset__'

// Cryptographically secure 6-digit code
export function generateOtp(): string {
  return String(randomInt(100000, 1000000))
}

// Quick check that the email domain has a mail server (catches fake domains like abc@notarealsite.xyz)
export async function emailDomainCanReceiveMail(email: string): Promise<boolean> {
  const domain = email.split('@')[1]
  if (!domain) return false

  try {
    const records = await resolveMx(domain)
    return records.length > 0
  } catch (error) {
    const code = (error as { code?: string }).code
    if (code === 'ENOTFOUND' || code === 'ENODATA') return false
    // A temporary DNS problem should not block a real user
    return true
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// Sends the code by email. Throws a readable error if the address is rejected or sending fails.
export async function sendOtpEmail(
  to: string,
  name: string,
  code: string,
  purpose: 'signup' | 'login' | 'reset' = 'signup',
): Promise<void> {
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
    secure: port === 465, // true for port 465, false for 587 (STARTTLS)
    auth: { user, pass },
  })

  const minutes = OTP_TTL_MS / 60000
  const safeName = escapeHtml(name)
  const action =
    purpose === 'login' ? 'log in' : purpose === 'reset' ? 'reset your password' : 'sign up'
  const subject =
    purpose === 'reset'
      ? `${code} is your GeoShield password reset code`
      : `${code} is your GeoShield verification code`
  const intro =
    purpose === 'reset'
      ? 'Use this code to reset your password:'
      : 'Use this code to verify your email address:'

  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM || `GeoShield <${user}>`,
      to,
      subject,
      text: `Hi ${name},\n\n${intro} ${code}\nIt expires in ${minutes} minutes.\n\nIf you did not try to ${action}, you can ignore this email.`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:24px;color:#0f172a">
          <h2 style="margin:0 0 8px">Geo<span style="color:#0d9488">Shield</span></h2>
          <p>Hi ${safeName},</p>
          <p>${intro}</p>
          <p style="font-size:32px;font-weight:700;letter-spacing:8px;margin:16px 0">${code}</p>
          <p>The code expires in ${minutes} minutes.</p>
          <p style="color:#64748b;font-size:13px">If you did not try to ${action}, you can ignore this email.</p>
        </div>`,
    })
  } catch (error) {
    // The real reason (for example a wrong SMTP password) goes to the server log only
    console.error('Failed to send OTP email:', error)

    const e = error as { code?: string; rejected?: string[]; responseCode?: number }
    const addressRejected =
      e.code === 'EENVELOPE' ||
      (Array.isArray(e.rejected) && e.rejected.length > 0) ||
      (typeof e.responseCode === 'number' && e.responseCode >= 550 && e.responseCode <= 554)

    if (addressRejected) {
      throw createError({
        statusCode: 400,
        statusMessage: 'We could not find this email address. Please check it and try again.',
      })
    }
    throw createError({
      statusCode: 502,
      statusMessage: 'We could not send the verification email. Please try again in a moment.',
    })
  }
}