"use server"

import {
  summarizeContact,
  validateContactFields,
} from "@/lib/contact"

export type ContactActionState = {
  status: "idle" | "success" | "error"
  message: string | null
}

export async function submitContact(
  _prev: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const result = validateContactFields({
    name: formData.get("name") as string | null,
    email: formData.get("email") as string | null,
    company: formData.get("company") as string | null,
    message: formData.get("message") as string | null,
  })

  if (!result.ok) {
    return {
      status: "error",
      message: result.error,
    }
  }

  // Local / demo fallback: accept the inquiry without an email provider.
  // Aggregate-only log — no raw personal fields.
  console.info("[lotus-contact]", summarizeContact(result.fields))

  return {
    status: "success",
    message: "Thanks — we’ll be in touch shortly.",
  }
}
