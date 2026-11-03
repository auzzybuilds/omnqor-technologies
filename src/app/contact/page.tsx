import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero, Section, SectionHeading } from "@/components/shared/section";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact OMNQOR Technologies for business, product, press, or general inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a conversation"
        description="Business partnerships, product questions, press, and general inquiries—send a clear message and we will route it appropriately."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Reach us"
              title="Direct and professional"
              description="Prefer email? Write to the address below. Form submissions are stored securely and only marked successful after confirmation."
            />
            <a
              href={`mailto:${brand.supportEmail}`}
              className="inline-flex text-omnqor-accent hover:underline"
            >
              {brand.supportEmail}
            </a>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
