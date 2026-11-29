import { LoginForm } from "@/components/features/auth-forms";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Sign In]",
  alternates: { canonical: "/account/login" },
};

export default function LoginPage() {
  return (
    <div className="container-gallery py-16 lg:py-24">
      <div className="mb-10 text-center">
        <p className="label-caps text-brass">[Account]</p>
        <h1 className="mt-3 font-display text-display-md">[Sign In]</h1>
      </div>
      <LoginForm />
    </div>
  );
}
