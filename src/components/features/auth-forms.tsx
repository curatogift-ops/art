"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button, Input } from "@/components/ui";
import { useAuth } from "@/lib/providers";

export function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await login(email, password);
    setLoading(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    router.push("/account/profile");
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-5" noValidate>
      <Input
        label="[Email]"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        label="[Password]"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && (
        <p className="text-sm text-brass" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" fullWidth loading={loading}>
        [Sign In]
      </Button>
      <p className="text-center text-sm text-ink-soft">
        [No account?]{" "}
        <Link href="/account/register" className="link-underline text-ink">
          [Register]
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await register(form);
    setLoading(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    router.push("/account/profile");
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="[First name]"
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          required
        />
        <Input
          label="[Last name]"
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          required
        />
      </div>
      <Input
        label="[Email]"
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />
      <Input
        label="[Password]"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />
      {error && (
        <p className="text-sm text-brass" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" fullWidth loading={loading}>
        [Create Account]
      </Button>
      <p className="text-center text-sm text-ink-soft">
        [Have an account?]{" "}
        <Link href="/account/login" className="link-underline text-ink">
          [Sign in]
        </Link>
      </p>
    </form>
  );
}
