"use client";

import { useMemo, useState } from "react";
import type { Application, ApplicationStatus } from "@/lib/db/schema";
import { applicationStatuses } from "@/lib/brand";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const toneFor: Record<
  ApplicationStatus,
  "default" | "accent" | "success" | "warning" | "danger"
> = {
  new: "accent",
  reviewing: "warning",
  interview: "warning",
  accepted: "success",
  declined: "danger",
};

export function ApplicationManager({
  initialItems,
}: {
  initialItems: Application[];
}) {
  const [items, setItems] = useState(initialItems);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string | null>(
    initialItems[0]?.id ?? null,
  );
  const [notes, setNotes] = useState(initialItems[0]?.internalNotes ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesStatus = status === "all" || item.status === status;
      const query = q.trim().toLowerCase();
      const matchesQuery =
        !query ||
        item.fullName.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.role.toLowerCase().includes(query) ||
        item.skills.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [items, q, status]);

  const selected = items.find((i) => i.id === selectedId) ?? null;

  async function updateStatus(next: ApplicationStatus) {
    if (!selected) return;
    setSaving(true);
    setError(null);
    const res = await fetch(`/api/admin/applications/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next, internalNotes: notes }),
    });
    const payload = (await res.json()) as {
      ok: boolean;
      data?: Application;
      error?: string;
    };
    setSaving(false);
    if (!res.ok || !payload.ok || !payload.data) {
      setError(payload.error || "Update failed");
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === payload.data!.id ? payload.data! : item)),
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            placeholder="Search name, email, skills…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <Select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All statuses</option>
            {applicationStatuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>
        <ul className="divide-y divide-omnqor-border border border-omnqor-border">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-sm text-omnqor-muted">
              No applications match.
            </li>
          ) : (
            filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="flex w-full flex-col gap-1 px-4 py-3 text-left hover:bg-white/5"
                  onClick={() => {
                    setSelectedId(item.id);
                    setNotes(item.internalNotes ?? "");
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium">{item.fullName}</span>
                    <Badge tone={toneFor[item.status]}>{item.status}</Badge>
                  </div>
                  <span className="text-xs text-omnqor-muted">
                    {item.role} · {item.email}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>

      <div className="border border-omnqor-border bg-omnqor-panel/20 p-5">
        {!selected ? (
          <p className="text-sm text-omnqor-muted">Select an application.</p>
        ) : (
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-semibold">
                {selected.fullName}
              </h2>
              <p className="text-sm text-omnqor-muted">
                {selected.email} · {selected.role} · {selected.experienceLevel}
              </p>
            </div>
            <p className="text-sm text-omnqor-muted">
              <strong className="text-omnqor-text">Skills:</strong>{" "}
              {selected.skills}
            </p>
            <p className="text-sm text-omnqor-muted whitespace-pre-wrap">
              {selected.introduction}
            </p>
            <p className="text-sm text-omnqor-muted whitespace-pre-wrap">
              {selected.motivation}
            </p>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.08em] text-omnqor-muted">
                Internal notes
              </label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {applicationStatuses.map((s) => (
                <Button
                  key={s}
                  type="button"
                  size="sm"
                  variant={selected.status === s ? "primary" : "secondary"}
                  disabled={saving}
                  onClick={() => updateStatus(s)}
                >
                  {s}
                </Button>
              ))}
            </div>
            {error ? (
              <p className="text-sm text-omnqor-danger" role="alert">
                {error}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
