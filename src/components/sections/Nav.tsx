"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { label: "System", href: "/#system" },
  {
    label: "Facebook & Instagram ads",
    href: "/facebook-instagram-ads-australia",
  },
  { label: "Guides", href: "/guides" },
  { label: "Xovera AI", href: "/#voxai" },
  { label: "Reporting", href: "/#proof" },
  { label: "Agencies", href: "/agencies" },
];

function contactHref(pathname: string): string {
  if (
    pathname === "/facebook-instagram-ads-australia" ||
    pathname === "/guides" ||
    pathname.startsWith("/guides/")
  ) {
    return "#contact";
  }
  if (pathname === "/") return "#contact";
  return "/#contact";
}

export function Nav() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const callHref = contactHref(pathname);

  return (
    <header className="glass-surface fixed inset-x-0 top-0 z-50 border-b border-border/40">
      <div className="container mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="Xovera home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "whitespace-nowrap rounded-md px-3 py-2 text-sm text-muted-foreground transition-fast hover:text-foreground",
                item.href === "/facebook-instagram-ads-australia" &&
                  "hidden xl:inline-flex",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden md:inline-flex" />
          <a
            href="https://go.xovera.io/"
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground transition-fast hover:text-foreground md:inline-flex"
          >
            Sign in
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </a>
          <Button
            href={callHref}
            variant="glass"
            size="default"
            className="hidden md:inline-flex"
            data-cta="nav-talk-to-us"
          >
            Talk to us
          </Button>
          <Button href={callHref} variant="hero" size="default" data-cta="nav-book-a-call">
            Book a call
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border/60 text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-border/40 bg-background px-5 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-md px-3 py-2.5 text-[15px] text-foreground/90"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={callHref}
                className="block rounded-md px-3 py-2.5 text-[15px] font-medium text-primary"
                onClick={() => setOpen(false)}
              >
                Book a strategy call
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
