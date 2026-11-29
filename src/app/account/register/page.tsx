import { RegisterForm } from "@/components/features/auth-forms";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Register]",
  alternates: { canonical: "/account/register" },
};

export default function RegisterPage() {
  return (
    <div className="container-gallery py-16 lg:py-24">
      <div className="mb-10 text-center">
        <p className="label-caps text-brass">[Account]</p>
        <h1 className="mt-3 font-display text-display-md">[Create Account]</h1>
      </div>
      <RegisterForm />
    </div>
  );
}
