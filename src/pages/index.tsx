import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, GraduationCap, Ticket } from "lucide-react";
import { Button } from "@/components/Button";
import Layout from "@/components/Layout";
import { formatPrice, services, site } from "@/lib/site";

const highlights = [
  {
    name: "Custom builds",
    description:
      "Websites and apps scoped to the problem — not a template with your logo on it.",
    icon: Code2,
  },
  {
    name: "Talent pathways",
    description:
      "Virtual internships that give teams capacity and juniors real experience.",
    icon: GraduationCap,
  },
  {
    name: "Community events",
    description:
      "An annual gathering for builders who prefer demos over slide decks.",
    icon: Ticket,
  },
];

export default function Home() {
  return (
    <Layout>
      <div className="flex flex-col">
        {/* Hero — one composition: brand, headline, support, CTAs, full-bleed visual */}
        <section className="relative isolate min-h-[min(92vh,900px)] overflow-hidden bg-brand-bg">
          <div
            className="absolute inset-0 -z-10"
            aria-hidden="true"
          >
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2400&q=80"
              alt=""
              fill
              priority
              className="object-cover opacity-[0.22] dark:opacity-[0.28]"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
          </div>

          <div className="mx-auto flex max-w-6xl flex-col justify-end px-6 pb-20 pt-28 sm:pb-28 sm:pt-36 lg:px-8">
            <p className="animate-fade-up text-sm font-medium tracking-[0.18em] text-primary uppercase">
              {site.name}
            </p>
            <h1 className="animate-fade-up animation-delay-100 mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-6xl sm:leading-[1.05]">
              {site.tagline}
            </h1>
            <p className="animate-fade-up animation-delay-200 mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              From Jos to clients worldwide — we design and ship web products,
              train talent, and host events that help teams move.
            </p>
            <div className="animate-fade-up animation-delay-300 mt-10 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="bg-brand-accent text-primary-foreground hover:opacity-95">
                <Link href="/contact">
                  Start a project
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/products">View services</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* What we do */}
        <section className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Practical technology, clear delivery
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                We take messy requirements and turn them into working software —
                with honest timelines and prices you can plan around.
              </p>
            </div>
            <ul className="mt-14 grid gap-10 sm:grid-cols-3">
              {highlights.map((item) => (
                <li key={item.name} className="flex flex-col">
                  <item.icon
                    className="h-6 w-6 text-primary"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-base font-semibold">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Services preview */}
        <section className="border-t border-border bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Services
                </h2>
                <p className="mt-4 text-base leading-7 text-muted-foreground">
                  Three offerings. Transparent pricing in Naira.
                </p>
              </div>
              <Button asChild variant="outline">
                <Link href="/products">All services</Link>
              </Button>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/products/${service.slug}`}
                  className="group rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <h3 className="text-lg font-semibold tracking-tight group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {service.summary}
                  </p>
                  <p className="mt-6 font-mono text-lg font-semibold tabular-nums">
                    {formatPrice(service.price)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {service.timeline}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 text-center lg:px-8">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Tell us what you need built
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-muted-foreground">
              Share the problem, budget range, and timeline. We’ll reply with a
              clear next step — usually within two business days.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
