"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-white/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          onClick={close}
          className="flex items-center gap-3"
          aria-label={`${siteConfig.acronym} home`}
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            priority
            className="h-10 w-auto"
          />
          <span className="text-lg font-semibold tracking-tight">
            {siteConfig.acronym}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {siteConfig.nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm transition-colors hover:text-brand",
                  active ? "font-medium text-brand" : "text-ink/70",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <ButtonLink href="/join" className="px-5 py-2">
            Join CETTH
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-ink hover:bg-surface lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-ink/5 bg-white lg:hidden"
        >
          <Container className="flex flex-col py-4">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className="py-3 text-lg text-ink/80 hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/join" className="mt-3">
              Join CETTH
            </ButtonLink>
          </Container>
        </nav>
      )}
    </header>
  );
}
