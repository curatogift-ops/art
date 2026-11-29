"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { AccountNav } from "@/components/layouts/account-nav";
import { Button, Input } from "@/components/ui";
import { useAuth } from "@/lib/providers";

export function ProfileForm() {
  const { user, isAuthenticated, isLoading, updateProfile } = useAuth();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [status, setStatus] = useState<"idle" | "success">("idle");

  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
      });
    }
  }, [user]);

  if (isLoading) return <div className="skeleton-wall h-64 w-full max-w-xl" />;

  if (!isAuthenticated) {
    return (
      <div className="border border-stone-line p-10">
        <h1 className="font-display text-display-sm">[Sign in required]</h1>
        <p className="mt-3 text-sm text-ink-soft">[Account gate description]</p>
        <Link
          href="/account/login"
          className="mt-6 inline-flex h-11 items-center border border-ink px-6 text-xs uppercase tracking-[0.1em]"
        >
          [Sign In]
        </Link>
      </div>
    );
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    updateProfile(form);
    setStatus("success");
  }

  return (
    <>
      <AccountNav />
      <h1 className="font-display text-display-md">[Profile]</h1>
      <form onSubmit={onSubmit} className="mt-8 max-w-xl space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="[First name]"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          />
          <Input
            label="[Last name]"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          />
        </div>
        <Input
          label="[Email]"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <Input
          label="[Phone]"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <Button type="submit">[Save profile]</Button>
        {status === "success" && (
          <p className="text-sm text-brass" role="status">
            [Profile saved]
          </p>
        )}
      </form>
    </>
  );
}
