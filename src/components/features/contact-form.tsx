"use client";

import { FormEvent, useState } from "react";
import { Button, Input, Textarea } from "@/components/ui";
import { SITE } from "@/lib/data/mock";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) next.name = "[Required]";
    if (!String(data.get("email") || "").includes("@"))
      next.email = "[Valid email required]";
    if (!String(data.get("message") || "").trim()) next.message = "[Required]";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 500));
    setStatus("success");
    e.currentTarget.reset();
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="label-caps text-brass">[Contact]</p>
        <h1 className="mt-3 font-display text-display-lg">[Get in Touch]</h1>
        <p className="mt-5 text-sm leading-relaxed text-ink-soft">
          [Contact intro paragraph]
        </p>
        <dl className="mt-10 space-y-4 text-sm">
          <div>
            <dt className="label-caps text-ink-soft">[Email]</dt>
            <dd className="mt-1">{SITE.email}</dd>
          </div>
          <div>
            <dt className="label-caps text-ink-soft">[Phone]</dt>
            <dd className="mt-1">{SITE.phone}</dd>
          </div>
          <div>
            <dt className="label-caps text-ink-soft">[Studio]</dt>
            <dd className="mt-1">{SITE.address}</dd>
          </div>
        </dl>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-5 lg:col-span-6 lg:col-start-7"
        noValidate
      >
        <Input label="[Name]" name="name" error={errors.name} />
        <Input label="[Email]" name="email" type="email" error={errors.email} />
        <Input label="[Subject]" name="subject" />
        <Textarea label="[Message]" name="message" error={errors.message} />
        <Button type="submit" loading={status === "loading"}>
          [Send Message]
        </Button>
        {status === "success" && (
          <p className="text-sm text-brass" role="status">
            [Message sent confirmation]
          </p>
        )}
      </form>
    </div>
  );
}
