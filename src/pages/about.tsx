import Image from "next/image";
import Link from "next/link";
import { Compass, Handshake, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import Layout from "@/components/Layout";
import { site } from "@/lib/site";

const values = [
  {
    name: "Clarity first",
    description:
      "Written scopes, fixed milestones, and no surprise invoices. You always know what ships next.",
    icon: Compass,
  },
  {
    name: "Craft over theatre",
    description:
      "We ship interfaces and systems people can use — not decks that promise the world.",
    icon: Sparkles,
  },
  {
    name: "Partnership",
    description:
      "Clients stay close to the work. Decisions are shared; delivery stays ours.",
    icon: Handshake,
  },
];

export default function About() {
  return (
    <Layout>
      <div className="flex flex-col">
        <section className="relative isolate overflow-hidden border-b border-border bg-brand-bg">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-8">
            <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
              About
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              A studio built for problems that need software
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {site.name} is a global technology studio rooted in Jos, Nigeria.
              We work with teams anywhere who need a reliable partner to design,
              build, and launch web solutions — across sectors, without the
              buzzword fog.
            </p>
          </div>
        </section>

        <section className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                How we work
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Most engagements start with a short discovery call. We map the
                problem, propose a scope you can approve, then build in visible
                increments. You get demos, not radio silence.
              </p>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Beyond client work, we run a virtual internship program and an
                annual tech event — ways to grow talent and connect builders in
                our network.
              </p>
              <div className="mt-8">
                <Button asChild>
                  <Link href="/contact">Work with us</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
                alt="Team collaborating around a laptop"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight">
                What we stand for
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Three principles guide every engagement — whether it’s a six-week
                build or a one-day event.
              </p>
            </div>
            <ul className="mt-14 grid gap-10 sm:grid-cols-3">
              {values.map((value) => (
                <li key={value.name}>
                  <value.icon
                    className="h-6 w-6 text-primary"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-base font-semibold">{value.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {value.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </Layout>
  );
}
