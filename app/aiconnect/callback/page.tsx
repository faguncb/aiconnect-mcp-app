import type { Metadata } from "next";
import { SignInReturn } from "./SignInReturn";

export const metadata: Metadata = {
  title: "Signing in",
  robots: { index: false, follow: false },
};

export default function SignInCallbackPage() {
  return <SignInReturn />;
}
