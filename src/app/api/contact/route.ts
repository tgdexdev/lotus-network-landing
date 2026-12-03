import { NextResponse } from "next/server"
import {
  CONTACT_LIMITS,
  summarizeContact,
  validateContactFields,
} from "@/lib/contact"

type ContactPayload = {
  name?: string
  email?: string
  company?: string
  message?: string
}

const rateBucket = new Map<string, { count: number; resetAt: number }>()

function clientKey(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  )
}

function allowRequest(key: string) {
  const now = Date.now()
  const windowMs = 60_000
  const max = 8
  const current = rateBucket.get(key)

  if (!current || current.resetAt <= now) {
    rateBucket.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }

  if (current.count >= max) return false
  current.count += 1
  return true
}

export async function POST(request: Request) {
  if (!allowRequest(clientKey(request))) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again shortly." },
      { status: 429 }
    )
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0")
  if (contentLength > CONTACT_LIMITS.bodyBytes) {
    return NextResponse.json(
      { ok: false, error: "Request body is too large." },
      { status: 413 }
    )
  }

  let raw: string
  try {
    raw = await request.text()
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    )
  }

  if (raw.length > CONTACT_LIMITS.bodyBytes) {
    return NextResponse.json(
      { ok: false, error: "Request body is too large." },
      { status: 413 }
    )
  }

  let body: ContactPayload
  try {
    body = JSON.parse(raw) as ContactPayload
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    )
  }

  const result = validateContactFields(body)
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: 400 }
    )
  }

  // Aggregate-only log — no raw personal fields.
  console.info("[lotus-contact]", summarizeContact(result.fields))

  return NextResponse.json({
    ok: true,
    message: "Thanks — we’ll be in touch shortly.",
  })
}
