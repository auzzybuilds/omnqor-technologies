"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactInput } from "@/lib/validation/forms";
import { inquiryCategories } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successId, setSuccessId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm<ContactInput>({
    defaultValues: {
      category: "Project inquiry",
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    setSuccessId(null);
    setFieldErrors({});

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !next[key as keyof ContactInput]) {
          next[key as keyof ContactInput] = issue.message;
        }
      }
      setFieldErrors(next);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const payload = (await res.json()) as {
        ok: boolean;
        error?: string;
        data?: { id: string };
      };
      if (!res.ok || !payload.ok || !payload.data?.id) {
        setServerError(
          payload.error || "We could not send your message. Please try again.",
        );
        return;
      }
      setSuccessId(payload.data.id);
      reset();
    } catch {
      setServerError("Network error. Your message was not submitted.");
    }
  });

  if (successId) {
    return (
      <div
        className="border border-omnqor-success/30 bg-omnqor-success/10 px-6 py-8"
        role="status"
      >
        <h3 className="font-display text-xl font-semibold">Message received</h3>
        <p className="mt-3 text-sm text-omnqor-muted">
          Your inquiry was stored successfully. Reference:{" "}
          <span className="font-mono text-omnqor-text">{successId}</span>
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-6"
          onClick={() => setSuccessId(null)}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div>
        <Label htmlFor="category">Inquiry category</Label>
        <Select id="category" {...register("category")}>
          {inquiryCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </Select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" autoComplete="name" {...register("name")} />
          {fieldErrors.name ? (
            <p className="mt-1 text-xs text-omnqor-danger">{fieldErrors.name}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            {...register("email")}
          />
          {fieldErrors.email ? (
            <p className="mt-1 text-xs text-omnqor-danger">{fieldErrors.email}</p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="subject">Subject</Label>
        <Input id="subject" {...register("subject")} />
        {fieldErrors.subject ? (
          <p className="mt-1 text-xs text-omnqor-danger">
            {fieldErrors.subject}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" rows={6} {...register("message")} />
        {fieldErrors.message ? (
          <p className="mt-1 text-xs text-omnqor-danger">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
        <Label htmlFor="contact-website">Website</Label>
        <Input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverError ? (
        <div
          className="border border-omnqor-danger/40 bg-omnqor-danger/10 px-4 py-3 text-sm text-omnqor-danger"
          role="alert"
        >
          {serverError}
        </div>
      ) : null}

      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
