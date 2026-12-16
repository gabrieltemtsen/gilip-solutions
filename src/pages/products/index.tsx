import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { services } from "@/lib/site";

export default function Products() {
  return (
    <Layout>
      <div className="border-b border-border bg-brand-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-8">
          <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
            Services
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Clear offerings. Honest pricing.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Pick a starting point. Every engagement is scoped before work
            begins — so you know what you’re buying.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
