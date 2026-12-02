import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";

export function DirectionalArrow({
  locale,
  reverse = false,
  className = "size-[18px] shrink-0",
}: {
  locale: Locale;
  reverse?: boolean;
  className?: string;
}) {
  const isRtl = locale === "ar";
  const showLeft = reverse ? !isRtl : isRtl;
  return showLeft ? (
    <ArrowLeft className={className} aria-hidden="true" />
  ) : (
    <ArrowRight className={className} aria-hidden="true" />
  );
}
