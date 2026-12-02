import type { Metadata } from "next";
import { HomePageView } from "@/components/pages/HomePageView";

export const metadata: Metadata = {
  title: "Rayan Pay — Powering the Future of Digital Payments in Saudi Arabia",
};

export default function EnHomePage() {
  return <HomePageView locale="en" />;
}
