import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "./Button";
import { formatPrice, type Service } from "@/lib/site";

interface ProductCardProps {
  product: Service;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold tracking-tight">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
          {product.summary}
        </p>
        <div className="mt-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xl font-semibold tabular-nums text-foreground">
              {formatPrice(product.price)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {product.timeline}
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href={`/products/${product.slug}`}>
              Details
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

export type { Service as Product };
