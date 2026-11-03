"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  applicationSchema,
  type ApplicationInput,
} from "@/lib/validation/forms";
import { experienceLevels, roles } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type FieldErrors = Partial<Record<keyof ApplicationInput, string>>;

export function ApplicationForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successId, setSuccessId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm<ApplicationInput>({
    defaultValues: {
      fullName: "",
      email: "",
      role: "Software Engineer",
      experienceLevel: "3–5 years",
      skills: "",
      portfolioUrl: "",
      linkedinUrl: "",
      introduction: "",
      motivation: "",
      website: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    setSuccessId(null);
    setFieldErrors({});

    const parsed = applicationSchema.safeParse(values);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !next[key as keyof ApplicationInput]) {
          next[key as keyof ApplicationInput] = issue.message;
        }
      }
      setFieldErrors(next);
      return;
    }

    try {
      const res = await fetch("/api/applications", {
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
          payload.error ||
            "We could not submit your application. Please try again.",
        );
        return;
      }
      setSuccessId(payload.data.id);
      reset();
    } catch {
      setServerError("Network error. Your application was not submitted.");
    }
  });

  if (successId) {
    return (
      <div
        className="border border-omnqor-success/30 bg-omnqor-success/10 px-6 py-8"
        role="status"
      >
        <h3 className="font-display text-xl font-semibold text-omnqor-text">
          Application received
        </h3>
        <p className="mt-3 text-sm text-omnqor-muted">
          Thank you. Your application was stored successfully. Reference:{" "}
          <span className="font-mono text-omnqor-text">{successId}</span>
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-6"
          onClick={() => setSuccessId(null)}
        >
          Submit another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="fullName">Full name</Label>
          <Input id="fullName" autoComplete="name" {...register("fullName")} />
          {fieldErrors.fullName ? (
            <p className="mt-1 text-xs text-omnqor-danger">
              {fieldErrors.fullName}
            </p>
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="role">Professional role</Label>
          <Select id="role" {...register("role")}>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="experienceLevel">Experience level</Label>
          <Select id="experienceLevel" {...register("experienceLevel")}>
            {experienceLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="skills">Skills</Label>
        <Input
          id="skills"
          placeholder="TypeScript, PostgreSQL, system design…"
          {...register("skills")}
        />
        {fieldErrors.skills ? (
          <p className="mt-1 text-xs text-omnqor-danger">{fieldErrors.skills}</p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="portfolioUrl">Portfolio or GitHub URL</Label>
          <Input
            id="portfolioUrl"
            type="url"
            placeholder="https://"
            {...register("portfolioUrl")}
          />
          {fieldErrors.portfolioUrl ? (
            <p className="mt-1 text-xs text-omnqor-danger">
              {fieldErrors.portfolioUrl}
            </p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
          <Input
            id="linkedinUrl"
            type="url"
            placeholder="https://"
            {...register("linkedinUrl")}
          />
          {fieldErrors.linkedinUrl ? (
            <p className="mt-1 text-xs text-omnqor-danger">
              {fieldErrors.linkedinUrl}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="introduction">Short introduction</Label>
        <Textarea id="introduction" rows={4} {...register("introduction")} />
        {fieldErrors.introduction ? (
          <p className="mt-1 text-xs text-omnqor-danger">
            {fieldErrors.introduction}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="motivation">Why do you want to join?</Label>
        <Textarea id="motivation" rows={4} {...register("motivation")} />
        {fieldErrors.motivation ? (
          <p className="mt-1 text-xs text-omnqor-danger">
            {fieldErrors.motivation}
          </p>
        ) : null}
      </div>

      <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
        <Label htmlFor="website">Website</Label>
        <Input
          id="website"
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
        {isSubmitting ? "Submitting…" : "Submit application"}
      </Button>
      <p className="text-xs text-omnqor-subtle">
        Success is shown only after the server confirms storage. We never claim
        an application was submitted without confirmation.
      </p>
    </form>
  );
}
