import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RootDocument } from "@/components/layout/RootDocument";

export const metadata: Metadata = {
  title: "Rayan Pay — Saudi Payment Gateway",
  description:
    "Modern digital payment infrastructure built in Riyadh for ambitious businesses across Saudi Arabia.",
};

export default function LtrLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
