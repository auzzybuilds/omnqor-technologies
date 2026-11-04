import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import {
  CinematicPageHero,
  CinematicPanel,
} from "@/components/shared/cinematic-shell";
import { Section, SectionHeading } from "@/components/shared/section";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact OMNQOR Technologies for partnerships, product questions, press, or general inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <CinematicPageHero
        eyebrow="Contact"
        title="Talk with OMNQOR"
        description="Partnerships, product questions, press, and general inquiries—send a clear message and we will get back to you."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Reach us"
              title="We read every message"
              description="Prefer email? Write directly. Or use the form—both routes reach the OMNQOR team."
            />
            <a
              href={`mailto:${brand.supportEmail}`}
              className="inline-flex text-omnqor-accent hover:underline"
            >
              {brand.supportEmail}
            </a>
          </div>
          <CinematicPanel className="p-5 sm:p-8">
            <ContactForm />
          </CinematicPanel>
        </div>
      </Section>
    </>
  );
}
