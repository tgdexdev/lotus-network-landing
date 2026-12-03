export const CONTACT_LIMITS = {
  name: 120,
  email: 254,
  company: 160,
  message: 4000,
  bodyBytes: 16_384,
} as const

export type ContactFields = {
  name: string
  email: string
  company: string
  message: string
}

export type ContactValidationResult =
  | { ok: true; fields: ContactFields }
  | { ok: false; error: string }

function isValidEmail(email: string) {
  if (email.length > CONTACT_LIMITS.email) return false
  // Length-capped first to avoid ReDoS on crafted oversized input.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validateContactFields(input: {
  name?: string | null
  email?: string | null
  company?: string | null
  message?: string | null
}): ContactValidationResult {
  const name = String(input.name ?? "").trim()
  const email = String(input.email ?? "").trim()
  const company = String(input.company ?? "").trim()
  const message = String(input.message ?? "").trim()

  if (!name || !email || !message) {
    return { ok: false, error: "Name, email, and message are required." }
  }

  if (
    name.length > CONTACT_LIMITS.name ||
    email.length > CONTACT_LIMITS.email ||
    company.length > CONTACT_LIMITS.company ||
    message.length > CONTACT_LIMITS.message
  ) {
    return { ok: false, error: "One or more fields are too long." }
  }

  if (!isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." }
  }

  return {
    ok: true,
    fields: { name, email, company, message },
  }
}

export function summarizeContact(fields: ContactFields) {
  return {
    nameLength: fields.name.length,
    emailDomain: fields.email.includes("@")
      ? fields.email.slice(fields.email.lastIndexOf("@") + 1)
      : null,
    hasCompany: Boolean(fields.company),
    messageLength: fields.message.length,
    receivedAt: new Date().toISOString(),
  }
}
