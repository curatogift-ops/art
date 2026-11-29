"use client";

import { Button, Input, Reveal } from "@/components/ui";
import { FormEvent, useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      setStatus("error");
      setMessage("[Enter a valid email]");
      return;
    }
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 500));
    setStatus("success");
    setMessage("[Subscribed — confirmation placeholder]");
    setEmail("");
  }

  return (
    <section className="border-b border-stone-line bg-wall-muted/50 py-20 lg:py-28">
      <div className="container-gallery">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="label-caps text-brass">[Section 10]</p>
              <h2 className="mt-3 font-display text-display-md">[Newsletter]</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                [Newsletter supporting sentence]
              </p>
            </div>
            <form
              onSubmit={onSubmit}
              className="flex flex-col gap-4 sm:flex-row sm:items-end lg:col-span-6 lg:col-start-7"
              noValidate
            >
              <Input
                label="[Email]"
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="[email@example.com]"
                error={status === "error" ? message : undefined}
                disabled={status === "loading"}
              />
              <Button
                type="submit"
                loading={status === "loading"}
                className="sm:mb-[2px] sm:w-auto"
              >
                [Subscribe]
              </Button>
            </form>
          </div>
          {status === "success" && (
            <p className="mt-4 text-sm text-brass" role="status">
              {message}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
