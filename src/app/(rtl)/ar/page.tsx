import type { Metadata } from "next";
import { HomePageView } from "@/components/pages/HomePageView";

export const metadata: Metadata = {
  title: "ريان باي — تمكين مستقبل المدفوعات الرقمية في المملكة العربية السعودية",
};

export default function ArHomePage() {
  return <HomePageView locale="ar" />;
}
