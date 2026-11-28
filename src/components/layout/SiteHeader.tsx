"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useCallback, useEffect, useId, useState } from "react";
import { BrandMark } from "@/components/layout/BrandMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { mainNavigation, type NavItem } from "@/data/navigation";
import { cn } from "@/lib/cn";

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/" || pathname === "";
  }

  const normalised = href.endsWith("/") ? href.slice(0, -1) : href;
  return pathname === href || pathname === normalised || pathname.startsWith(`${normalised}/`);
}

function DesktopDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const active = isActivePath(pathname, item.href);

  if (!item.children?.length) {
    return null;
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          active || open ? "text-primary" : "text-navy/80 hover:text-primary",
        )}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
          }
        }}
      >
        {item.label}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={panelId}
            role="menu"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute top-full left-0 z-50 w-[22rem] pt-3"
          >
            <div className="overflow-hidden rounded-lg border border-border bg-white shadow-[0_18px_40px_rgba(16,24,40,0.12)]">
              <div className="border-b border-border bg-surface px-4 py-3">
                <Link
                  href={item.href}
                  className="text-sm font-medium text-primary transition-colors hover:text-accent"
                  role="menuitem"
                  onClick={() => setOpen(false)}
                >
                  View all {item.label.toLowerCase()}
                </Link>
              </div>
              <ul className="p-2">
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      role="menuitem"
                      className="block rounded-md px-3 py-2.5 transition-colors hover:bg-surface"
                      onClick={() => setOpen(false)}
                    >
                      <span className="block text-sm font-medium text-navy">
                        {child.label}
                      </span>
                      {child.description ? (
                        <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                          {child.description}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
      {mainNavigation.map((item) => {
        if (item.children?.length) {
          return <DesktopDropdown key={item.href} item={item} />;
        }

        const active = isActivePath(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active ? "text-primary" : "text-navy/80 hover:text-primary",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleClose = useCallback(() => {
    setExpanded(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close navigation overlay"
            className="fixed inset-0 z-40 bg-navy/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-white shadow-xl lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <BrandMark compact />
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-navy transition-colors hover:bg-surface"
                aria-label="Close menu"
                onClick={handleClose}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile primary">
              <ul className="space-y-1">
                {mainNavigation.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  const hasChildren = Boolean(item.children?.length);
                  const isExpanded = expanded === item.href;

                  return (
                    <li key={item.href}>
                      {hasChildren ? (
                        <div className="rounded-md">
                          <div className="flex items-center">
                            <Link
                              href={item.href}
                              className={cn(
                                "flex-1 rounded-md px-3 py-3 text-base font-medium",
                                active ? "text-primary" : "text-navy",
                              )}
                              onClick={handleClose}
                            >
                              {item.label}
                            </Link>
                            <button
                              type="button"
                              className="mr-1 inline-flex h-10 w-10 items-center justify-center rounded-md text-navy hover:bg-surface"
                              aria-expanded={isExpanded}
                              aria-label={`Toggle ${item.label} submenu`}
                              onClick={() =>
                                setExpanded((current) =>
                                  current === item.href ? null : item.href,
                                )
                              }
                            >
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 transition-transform",
                                  isExpanded && "rotate-180",
                                )}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                          <AnimatePresence initial={false}>
                            {isExpanded ? (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden border-l border-border ml-3 pl-2"
                              >
                                {item.children?.map((child) => (
                                  <li key={child.href}>
                                    <Link
                                      href={child.href}
                                      className="block rounded-md px-3 py-2.5 text-sm text-muted transition-colors hover:bg-surface hover:text-navy"
                                      onClick={handleClose}
                                    >
                                      {child.label}
                                    </Link>
                                  </li>
                                ))}
                              </motion.ul>
                            ) : null}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          className={cn(
                            "block rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-surface",
                            active ? "text-primary" : "text-navy",
                          )}
                          onClick={handleClose}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-border p-5">
              <Button href="/contact/" className="w-full" onClick={handleClose}>
                Talk to us
              </Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobileNav = useCallback(() => setMobileOpen(false), []);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/95 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]">
        <BrandMark />
        <DesktopNav />
        <div className="flex items-center gap-2">
          <Button href="/contact/" size="sm" className="hidden sm:inline-flex">
            Talk to us
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-navy transition-colors hover:bg-surface lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>
      <MobileNav open={mobileOpen} onClose={closeMobileNav} />
    </header>
  );
}
