import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/container";

async function CurrentYear() {
  await connection();
  return new Date().getFullYear();
}

export function Footer() {
  const socials = Object.entries(siteConfig.social).filter(([, url]) => url);

  return (
    <footer className="border-t border-ink/5 bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold">{siteConfig.acronym}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/70">
            {siteConfig.name}
            <br />
            {siteConfig.university}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-medium">Explore</p>
          <ul className="mt-3 space-y-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ink/70 transition-colors hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-medium">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-ink/70">
            <li>{siteConfig.contact.email}</li>
            <li>{siteConfig.contact.location}</li>
            {siteConfig.contact.phone && <li>{siteConfig.contact.phone}</li>}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-4 flex gap-4">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm capitalize text-ink/70 transition-colors hover:text-brand"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
      <div className="border-t border-ink/5 py-5 text-center text-xs text-ink/50">
        ©{" "}
        <Suspense fallback={null}>
          <CurrentYear />
        </Suspense>{" "}
        {siteConfig.acronym}. All rights reserved.
      </div>
    </footer>
  );
}
