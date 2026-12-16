import { FormEvent, useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/Button";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import { site } from "@/lib/site";

type Status = "idle" | "sent";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Client-side confirmation until a mail API is wired
    setStatus("sent");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Layout>
      <div className="border-b border-border bg-brand-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-8">
          <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
            Contact
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Let’s talk about your next build
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Share a short brief. We reply within two business days with
            questions or a proposed next step.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Studio details
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Based in Jos, working with clients globally. Prefer email for
              project inquiries.
            </p>

            <dl className="mt-8 space-y-6">
              <div className="flex gap-4">
                <dt className="sr-only">Address</dt>
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <dd className="text-sm leading-6">
                  <p className="font-medium text-foreground">Studio</p>
                  <p className="mt-1 text-muted-foreground">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.country}
                  </p>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="sr-only">Phone</dt>
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <dd className="text-sm leading-6">
                  <p className="font-medium text-foreground">Phone</p>
                  <a
                    href={site.phoneHref}
                    className="mt-1 block text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="sr-only">Email</dt>
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <dd className="text-sm leading-6">
                  <p className="font-medium text-foreground">Email</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1 block text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>

            <p className="mt-8 text-sm text-muted-foreground">{site.hours}</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            {status === "sent" ? (
              <div className="flex flex-col items-start gap-4 py-8" role="status">
                <CheckCircle2 className="h-8 w-8 text-primary" aria-hidden="true" />
                <h2 className="text-xl font-semibold tracking-tight">
                  Message noted
                </h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  Thanks — we’ll follow up at the email you provided. For faster
                  replies, you can also write us directly at{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    {site.email}
                  </a>
                  .
                </p>
                <Button type="button" variant="outline" onClick={() => setStatus("idle")}>
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    autoComplete="off"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        subject: e.target.value,
                      }))
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    required
                    className="min-h-[140px]"
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Send message
                </Button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-border">
          <div className="relative aspect-[2/1] min-h-[240px]">
            <iframe
              title="Map of Jos, Plateau State, Nigeria"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.828221074226!2d8.872552114157084!3d9.896527192905984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105375cfc13e71f7%3A0x44adf7762e5d1d10!2sJos%2C%20Plateau%20State%2C%20Nigeria!5e0!3m2!1sen!2sng!4v1698937161045!5m2!1sen!2sng"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
