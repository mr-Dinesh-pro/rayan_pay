import type { Metadata } from "next";
import { SolutionsPageView } from "@/components/pages/SolutionsPageView";

export const metadata: Metadata = {
  title: "Rayan Pay — Payment Solutions for Saudi Businesses",
};

export default function EnSolutionsPage() {
  return <SolutionsPageView locale="en" />;
}
