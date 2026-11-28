import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";
import { footerNavigation } from "@/data/navigation";
import { productCategories, products } from "@/data/products";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0b1220] text-white">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <BrandMark tone="inverse" />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
              {company.supportingStatement}
            </p>
            <Link
              href="/contact/"
              className="mt-6 inline-flex text-sm font-medium text-accent transition-colors hover:text-white"
            >
              Start a conversation
            </Link>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-heading text-xs font-semibold tracking-[0.14em] text-white/45 uppercase">
                Company
              </h2>
              <ul className="mt-5 space-y-3">
                {footerNavigation.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-xs font-semibold tracking-[0.14em] text-white/45 uppercase">
                Offerings
              </h2>
              <ul className="mt-5 space-y-3">
                {footerNavigation.offerings.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-xs font-semibold tracking-[0.14em] text-white/45 uppercase">
                Innovations
              </h2>
              <ul className="mt-5 space-y-4">
                {productCategories.map((category) => {
                  const names = products
                    .filter((product) => product.category === category.id)
                    .map((product) => product.name)
                    .join(" · ");

                  return (
                    <li key={category.id}>
                      <Link
                        href={`/products/#${category.id}`}
                        className="block transition-colors hover:text-white"
                      >
                        <span className="block text-sm font-medium text-white/90">
                          {category.label}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-white/45">
                          {names}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/45">
            © {year} {company.legalName}. All rights reserved.
          </p>
          <p className="text-sm text-white/45">
            Engineering technology. Enabling progress.
          </p>
        </div>
      </Container>
    </footer>
  );
}
