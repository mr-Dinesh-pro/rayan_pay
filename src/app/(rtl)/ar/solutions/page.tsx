import type { Metadata } from "next";
import { SolutionsPageView } from "@/components/pages/SolutionsPageView";

export const metadata: Metadata = {
  title: "ريان باي — حلول المدفوعات للشركات السعودية",
};

export default function ArSolutionsPage() {
  return <SolutionsPageView locale="ar" />;
}
