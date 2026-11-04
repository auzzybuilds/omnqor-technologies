"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactInput } from "@/lib/validation/forms";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormValues = {
  name: string;
  email: string;
  company: string;
  message: string;
  website?: string;
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;

export function ProjectInquiryForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successId, setSuccessId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    setSuccessId(null);
    setFieldErrors({});

    const company = values.company.trim();
    const payload: ContactInput = {
      category: "Project inquiry",
      name: values.name,
      email: values.email,
      subject: company
        ? `Project inquiry · ${company}`
        : "Project inquiry",
      message: company
        ? `Company: ${company}\n\n${values.message}`
        : values.message,
      website: values.website,
    };

    const localErrors: FieldErrors = {};
    if (values.name.trim().length < 2) localErrors.name = "Enter your name";
    if (!values.email.includes("@")) localErrors.email = "Enter a valid email";
    if (values.message.trim().length < 20) {
      localErrors.message = "Tell us a bit more about the project (20+ characters)";
    }
    if (Object.keys(localErrors).length) {
      setFieldErrors(localErrors);
      return;
    }

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      setServerError("Please check the form and try again.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json()) as {
        ok: boolean;
        error?: string;
        data?: { id: string };
      };
      if (!res.ok || !body.ok || !body.data?.id) {
        setServerError(
          body.error || "We could not send your message. Please try again.",
        );
        return;
      }
      setSuccessId(body.data.id);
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
        <h3 className="font-display text-xl font-semibold">Inquiry received</h3>
        <p className="mt-3 text-sm text-omnqor-muted">
          Thank you. We will review your project details and follow up. Reference:{" "}
          <span className="font-mono text-omnqor-text">{successId}</span>
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-6"
          onClick={() => setSuccessId(null)}
        >
          Submit another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="project-name">Name</Label>
          <Input
            id="project-name"
            autoComplete="name"
            {...register("name")}
          />
          {fieldErrors.name ? (
            <p className="mt-1 text-xs text-omnqor-danger">{fieldErrors.name}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="project-email">Email</Label>
          <Input
            id="project-email"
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
        <Label htmlFor="project-company">Company</Label>
        <Input
          id="project-company"
          autoComplete="organization"
          {...register("company")}
        />
      </div>

      <div>
        <Label htmlFor="project-message">Project description</Label>
        <Textarea id="project-message" rows={6} {...register("message")} />
        {fieldErrors.message ? (
          <p className="mt-1 text-xs text-omnqor-danger">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
        <Label htmlFor="project-website">Website</Label>
        <Input
          id="project-website"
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
        {isSubmitting ? "Sending…" : "Start a project"}
      </Button>
    </form>
  );
}
