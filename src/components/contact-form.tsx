"use client"

import { FormEvent, useState } from "react"
import { CONTACT_LIMITS, validateContactFields } from "@/lib/contact"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type FormState = "idle" | "submitting" | "success" | "error"

function buildMailto(fields: {
  name: string
  email: string
  company: string
  message: string
}) {
  const subject = encodeURIComponent(`Lotus Network inquiry from ${fields.name}`)
  const body = encodeURIComponent(
    [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Company: ${fields.company || "—"}`,
      "",
      fields.message,
    ].join("\n")
  )
  return `mailto:hello@lotusnetwork.ai?subject=${subject}&body=${body}`
}

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle")
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setState("submitting")
    setError(null)

    const form = event.currentTarget
    const data = new FormData(form)
    const result = validateContactFields({
      name: data.get("name") as string,
      email: data.get("email") as string,
      company: data.get("company") as string,
      message: data.get("message") as string,
    })

    if (!result.ok) {
      setError(result.error)
      setState("error")
      return
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.fields),
      })

      if (response.ok) {
        form.reset()
        setState("success")
        return
      }
    } catch {
      // Static hosting / offline fallback below.
    }

    window.location.href = buildMailto(result.fields)
    form.reset()
    setState("success")
  }

  if (state === "success") {
    return (
      <div
        className="rounded-xl border border-lotus/25 bg-mist/80 px-6 py-10 text-center"
        role="status"
        aria-live="polite"
      >
        <p className="font-[family-name:var(--font-display)] text-3xl text-ink">
          Message received.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          A Lotus Network partner will reply within one business day.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6 h-11 rounded-md px-5"
          onClick={() => setState("idle")}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={CONTACT_LIMITS.name}
            placeholder="Alex Rivera"
            className="h-11 rounded-md bg-white/70 px-3"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={CONTACT_LIMITS.email}
            placeholder="alex@company.com"
            className="h-11 rounded-md bg-white/70 px-3"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="company">Company</Label>
        <Input
          id="company"
          name="company"
          autoComplete="organization"
          maxLength={CONTACT_LIMITS.company}
          placeholder="Acme Industries"
          className="h-11 rounded-md bg-white/70 px-3"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">How can we help?</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={CONTACT_LIMITS.message}
          placeholder="Tell us about the workflows, teams, or outcomes you want AI to support."
          className="min-h-32 rounded-md bg-white/70 px-3 py-3"
        />
      </div>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          disabled={state === "submitting"}
          className="h-11 rounded-md px-6 text-[0.95rem]"
        >
          {state === "submitting" ? "Sending…" : "Request a conversation"}
        </Button>
        <p className="text-xs text-muted-foreground">
          Prefer email?{" "}
          <a
            href="mailto:hello@lotusnetwork.ai"
            className="text-lotus underline-offset-4 hover:underline"
          >
            hello@lotusnetwork.ai
          </a>
        </p>
      </div>
    </form>
  )
}
