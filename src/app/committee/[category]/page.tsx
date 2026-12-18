import { Metadata } from "next";
import { getCommitteeCategoryIds } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCommitteeCategoryIds().map((category) => ({ category }));
}

export const metadata: Metadata = {
  title: "Conference Committee | InC4 2026",
  description:
    "Meet the organizing committee members of InC4 2026. View the patrons, chairs, committee members, and program committee.",
  keywords:
    "InC4 committee, conference organizers, IEEE, academic committee, program committee, conference chairs",
  openGraph: {
    title: "Conference Committee | InC4 2026",
    description:
      "Meet the organizing committee members of InC4 2026.",
    type: "website",
    url: "https://ic4.co.in/committee",
  },
  alternates: {
    canonical: "https://ic4.co.in/committee",
  },
};

export default function CommitteeCategoryPage() {
  return null;
}
