import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const { email, location } = siteConfig.contact;
  const hasRealEmail = !email.includes("placeholder");
  const socials = Object.entries(siteConfig.social).filter(([, url]) => url);

  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch" />
      <section className="py-16 md:py-24">
        <Container className="grid gap-14 md:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <Mail size={20} className="mt-0.5 text-brand" />
              <div>
                <p className="text-sm text-ink/50">Email</p>
                {hasRealEmail ? (
                  <a href={`mailto:${email}`} className="hover:text-brand">
                    {email}
                  </a>
                ) : (
                  <p>{email}</p>
                )}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={20} className="mt-0.5 text-brand" />
              <div>
                <p className="text-sm text-ink/50">Location</p>
                <p>{location}</p>
              </div>
            </div>
            {socials.length > 0 && (
              <ul className="flex gap-5 pt-2">
                {socials.map(([name, url]) => (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="capitalize text-ink/70 hover:text-brand"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
