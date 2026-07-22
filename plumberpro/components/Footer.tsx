import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Logo } from "@/components/Logo";

const columns = [
  {
    title: "Homeowners",
    links: [
      { href: "/search", label: "Find a plumber" },
      { href: "/#services", label: "Browse services" },
      { href: "/blog", label: "Plumbing guides" },
      { href: "/contact", label: "Get support" },
    ],
  },
  {
    title: "Plumbers",
    links: [
      { href: "/register?type=plumber", label: "List your business" },
      { href: "/pricing", label: "Pricing plans" },
      { href: "/about", label: "Why PlumberPro" },
      { href: "/login", label: "Partner login" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
      { href: "/pricing", label: "Careers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/contact", label: "Terms of service" },
      { href: "/contact", label: "Privacy policy" },
      { href: "/contact", label: "Licensing standards" },
      { href: "/contact", label: "Trust & safety" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 lg:col-span-2">
            <Logo variant="white" />
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Connecting homeowners with licensed, verified plumbers across the
              United States — fast quotes, transparent pricing, no guesswork.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex size-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary"
                  aria-label="Social media link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-bold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/60 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} PlumberPro, Inc. All rights reserved.
          </p>
          <p className="text-xs text-white/50">Made for homeowners and pros across the USA 🇺🇸</p>
        </div>
      </div>
    </footer>
  );
}
