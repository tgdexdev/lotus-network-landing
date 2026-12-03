import Image from "next/image"
import { ContactForm } from "@/components/contact-form"
import { SiteHeader } from "@/components/site-header"

const services = [
  {
    title: "AI strategy that lands in operations",
    body: "We identify the few workflows where AI creates durable value for your business—then design a plan your operators can own.",
  },
  {
    title: "Custom systems, built and handed over",
    body: "From internal copilots to document pipelines and customer-facing assistants, we ship production-ready systems with clear ownership.",
  },
  {
    title: "Managed AI operations",
    body: "Monitoring, iteration, and governance stay with us so your teams keep shipping work—not babysitting models.",
  },
]

const steps = [
  {
    label: "01",
    title: "Discover",
    body: "A focused discovery on goals, data, risk, and the teams who will use the system every day.",
  },
  {
    label: "02",
    title: "Design & build",
    body: "We prototype quickly, validate with real users, then harden what works into a dependable service.",
  },
  {
    label: "03",
    title: "Operate & improve",
    body: "Ongoing measurement, refinement, and support—so the system stays useful as the business changes.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Lotus Network",
  description:
    "Done-for-you AI solutions for enterprise and mid-tier businesses.",
  url: "https://lotusnetwork.dev",
  email: "hello@lotusnetwork.ai",
  areaServed: "Worldwide",
  serviceType: [
    "AI strategy",
    "Custom AI development",
    "Managed AI operations",
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="top" className="flex-1">
        <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-white">
          <div className="absolute inset-0">
            <Image
              src="/images/hero-lotus.jpg"
              alt="Quiet modern conference room washed in forest-green evening light"
              fill
              priority
              className="hero-pan object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/78 via-ink/55 to-ink/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
          </div>

          <div className="grain relative">
            <SiteHeader />

            <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 md:justify-center md:px-8 md:pb-24 md:pt-24">
              <div className="max-w-2xl">
                <p className="reveal font-[family-name:var(--font-display)] text-4xl tracking-wide text-white sm:text-5xl md:text-6xl lg:text-7xl">
                  Lotus Network
                </p>
                <h1 className="reveal reveal-delay-1 mt-5 max-w-xl text-balance text-2xl font-medium leading-snug text-white/95 sm:text-3xl md:text-[2.1rem]">
                  Done-for-you AI for enterprise and mid-tier businesses.
                </h1>
                <p className="reveal reveal-delay-2 mt-5 max-w-lg text-base leading-relaxed text-white/75 md:text-lg">
                  We design, build, and operate practical AI systems—so your
                  teams get measurable outcomes without standing up an AI
                  department.
                </p>
                <div className="reveal reveal-delay-3 mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#contact"
                    className="inline-flex h-12 items-center rounded-md bg-white px-6 text-sm font-semibold text-ink transition hover:bg-mist"
                  >
                    Start a conversation
                  </a>
                  <a
                    href="#services"
                    className="inline-flex h-12 items-center rounded-md border border-white/30 px-6 text-sm font-medium text-white/90 transition hover:border-white/55 hover:bg-white/10"
                  >
                    What we offer
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="services"
          className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-lotus uppercase">
              Services
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink md:text-5xl">
              AI that shows up in the work.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Lotus Network is a done-for-you partner. We take ownership from
              discovery through operation—built for organizations that need
              results, not another pilot.
            </p>
          </div>

          <div className="mt-14 divide-y divide-border border-y border-border">
            {services.map((service) => (
              <article
                key={service.title}
                className="grid gap-3 py-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10 md:py-10"
              >
                <h3 className="text-xl font-semibold tracking-tight text-ink md:text-2xl">
                  {service.title}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {service.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="approach"
          className="border-y border-border bg-mist/60"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-16 md:px-8 md:py-28">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-lotus uppercase">
                Approach
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink md:text-5xl">
                Simple engagement. Serious delivery.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                No pricing theater. No generic platform pitch. A clear path from
                conversation to a working system your people trust.
              </p>

              <ol className="mt-10 space-y-8">
                {steps.map((step) => (
                  <li key={step.label} className="grid grid-cols-[auto_1fr] gap-4">
                    <span className="pt-1 font-[family-name:var(--font-display)] text-2xl text-lotus">
                      {step.label}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground md:text-base">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-sm md:mx-0 md:max-w-none">
              <Image
                src="/images/lotus-detail.jpg"
                alt="White lotus bloom on dark still water"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 90vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-24">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-sm bg-ink px-7 py-8 text-white md:px-9 md:py-10">
              <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl">
                Built for operators.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
                Mid-market and enterprise teams that need AI embedded in sales,
                support, operations, finance, or knowledge work—without the
                overhead of building an internal AI lab.
              </p>
            </div>
            <div className="rounded-sm border border-border bg-white/50 px-7 py-8 md:px-9 md:py-10">
              <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink md:text-4xl">
                Calm, accountable delivery.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                One partner from first brief to ongoing operations. Clear
                communication, documented systems, and a focus on outcomes your
                leadership can measure.
              </p>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="border-t border-border bg-white/40"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8 md:py-28">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-lotus uppercase">
                Contact
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink md:text-5xl">
                Tell us what you need.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Share a short note about your team and the problem you want AI
                to solve. We’ll respond with next steps—no automated pitch deck.
              </p>
              <div className="mt-8 space-y-2 text-sm text-muted-foreground">
                <p>
                  Email{" "}
                  <a
                    href="mailto:hello@lotusnetwork.ai"
                    className="font-medium text-lotus underline-offset-4 hover:underline"
                  >
                    hello@lotusnetwork.ai
                  </a>
                </p>
                <p>Response within one business day.</p>
              </div>
            </div>

            <div className="rounded-sm border border-border bg-mist/70 p-6 md:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-ink text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <p className="font-[family-name:var(--font-display)] text-2xl">
              Lotus Network
            </p>
            <p className="mt-2 max-w-sm text-sm text-white/60">
              Done-for-you AI solutions for enterprise and mid-tier businesses.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-white/60 md:items-end">
            <a
              href="mailto:hello@lotusnetwork.ai"
              className="transition hover:text-white"
            >
              hello@lotusnetwork.ai
            </a>
            <p>© 2026 Lotus Network. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
