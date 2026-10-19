import type { Metadata } from "next";
import { LandingPage } from "@/components/features/landing/landing-page";

export const metadata: Metadata = {
  title: "MockInterview AI — Your prep. All in one place.",
  description:
    "Practise role-based and company-specific interviews with an AI interviewer and get clear, structured feedback.",
};

export default function Home() {
  return <LandingPage />;
}


