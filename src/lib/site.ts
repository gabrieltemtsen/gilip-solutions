export type Service = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  price: number;
  currency: "NGN";
  timeline: string;
  image: string;
  features: string[];
};

export const site = {
  name: "Gilip Solutions",
  shortName: "Gilip",
  tagline: "Web solutions that solve real problems.",
  description:
    "A global technology studio building custom web products, training talent, and hosting events that move teams forward.",
  email: "contact@gilipsolutions.com",
  phone: "+234 905 239 0212",
  phoneHref: "tel:+2349052390212",
  address: {
    line1: "No. 2, opposite Steel Rolling Mill",
    line2: "Rayfield, Jos, Plateau State",
    country: "Nigeria",
  },
  hours: "Mon–Fri, 9:00–17:00 WAT",
  social: {
    // Placeholders — update when live
  },
} as const;

export const services: Service[] = [
  {
    id: "1",
    slug: "web-solutions",
    name: "Custom Web Solutions",
    summary:
      "Product sites, internal tools, and customer portals built to your brief.",
    description:
      "We design and ship production-ready web applications — from marketing sites to operational tools. Scope is fixed up front: discovery, design, build, launch, and a short support window.",
    price: 500_000,
    currency: "NGN",
    timeline: "6–10 weeks typical",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80",
    features: [
      "Discovery workshop and written scope",
      "Responsive UI in your brand",
      "CMS or admin where needed",
      "Deploy, handover, and 30-day support",
    ],
  },
  {
    id: "2",
    slug: "virtual-internship",
    name: "Virtual Internship",
    summary:
      "A structured remote placement that connects growing teams with vetted junior talent.",
    description:
      "A guided remote internship program for companies that need extra capacity without a full-time hire. Interns work on real tasks under mentor oversight, with clear deliverables and weekly check-ins.",
    price: 50_000,
    currency: "NGN",
    timeline: "8–12 week cohort",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    features: [
      "Matched candidates from our network",
      "Mentor check-ins and progress reports",
      "Defined project outcomes",
      "Certificate of completion",
    ],
  },
  {
    id: "3",
    slug: "annual-event",
    name: "Annual Tech Event",
    summary:
      "One day of practical talks, demos, and introductions — not another slide marathon.",
    description:
      "Our annual gathering brings builders, founders, and operators together for focused sessions on shipping software that works. Tickets include talks, workshops, and networking.",
    price: 10_000,
    currency: "NGN",
    timeline: "One-day event · next date announced seasonally",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80",
    features: [
      "Keynotes and breakout workshops",
      "Builder networking sessions",
      "Lunch and materials included",
      "Digital ticket and schedule",
    ],
  },
];

export function formatPrice(amount: number, currency: "NGN" = "NGN") {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getService(idOrSlug: string) {
  return services.find((s) => s.id === idOrSlug || s.slug === idOrSlug);
}

export const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/products" },
  { name: "Contact", href: "/contact" },
] as const;
