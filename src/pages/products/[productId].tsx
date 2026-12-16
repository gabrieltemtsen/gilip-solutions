import Image from "next/image";
import Link from "next/link";
import { GetStaticPaths, GetStaticProps } from "next";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/Button";
import {
  formatPrice,
  getService,
  services,
  type Service,
} from "@/lib/site";

type Props = {
  service: Service;
};

export default function ProductDetail({ service }: Props) {
  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:px-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All services
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
            <Image
              src={service.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {service.name}
            </h1>
            <p className="mt-4 font-mono text-3xl font-semibold tabular-nums text-primary">
              {formatPrice(service.price)}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {service.timeline}
            </p>
            <p className="mt-6 text-base leading-7 text-muted-foreground">
              {service.description}
            </p>

            <div className="mt-10">
              <h2 className="text-sm font-semibold tracking-tight">
                What’s included
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-6">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="sm:flex-1">
                <Link href="/contact">Get started</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="sm:flex-1">
                <a href={`mailto:contact@gilipsolutions.com?subject=${encodeURIComponent(service.name)}`}>
                  Ask a question
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: services.flatMap((s) => [
      { params: { productId: s.slug } },
      { params: { productId: s.id } },
    ]),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<Props> = async (context) => {
  const id = context.params?.productId;
  const service = typeof id === "string" ? getService(id) : undefined;

  if (!service) {
    return { notFound: true };
  }

  return { props: { service } };
};
