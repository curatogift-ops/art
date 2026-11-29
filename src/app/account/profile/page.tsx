import { ProfileForm } from "@/components/features/profile-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Profile]",
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return (
    <div className="container-gallery py-10 lg:py-16">
      <ProfileForm />
    </div>
  );
}
