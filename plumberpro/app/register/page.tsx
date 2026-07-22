import type { Metadata } from "next";
import { RegisterForm } from "@/components/RegisterForm";

export const metadata: Metadata = {
  title: "Sign Up",
  description:
    "Create a free PlumberPro account as a homeowner looking for a plumber, or as a licensed plumber ready to list your business.",
  alternates: { canonical: "/register" },
  robots: { index: false, follow: true },
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-bg px-4 py-16 sm:px-6">
      <RegisterForm />
    </div>
  );
}
