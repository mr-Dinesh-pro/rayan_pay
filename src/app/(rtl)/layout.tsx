import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RootDocument } from "@/components/layout/RootDocument";

export const metadata: Metadata = {
  title: "ريان باي — بوابة دفع سعودية متكاملة",
  description:
    "بنية تحتية حديثة للمدفوعات الرقمية مطورة في الرياض لخدمة الشركات الطموحة في المملكة العربية السعودية.",
};

export default function RtlLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="ar">{children}</RootDocument>;
}
