import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "white";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

interface ActionButtonProps extends BaseProps {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  onClick?: () => void;
  ariaLabel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#087a55] text-white border border-transparent hover:bg-[#066345] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087a55]",
  secondary:
    "bg-white text-[#17251f] border border-[#cbd5ce] hover:bg-[#f1f4ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087a55]",
  tertiary:
    "bg-transparent text-[#17251f] border border-transparent hover:bg-[#f1f4ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087a55]",
  white:
    "bg-white text-[#17251f] border border-transparent hover:bg-[#f1f4ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-[16px] py-[8px] text-[13px] leading-[18px]",
  md: "px-[24px] py-[9px] text-[15px] leading-[20px]",
  lg: "px-[24px] py-[16px] text-[15px] leading-[20px]",
};

export function Button(props: ActionButtonProps | LinkButtonProps) {
  const {
    variant = "primary",
    size = "lg",
    fullWidth = false,
    className = "",
    children,
  } = props;

  const hasDisplayOverride =
    /\b(hidden|flex|inline-flex|block|inline-block)\b/.test(className);

  const classes = [
    hasDisplayOverride ? "" : "inline-flex",
    "items-center justify-center gap-[8px] rounded-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (typeof props.href === "string") {
    return (
      <Link
        href={props.href}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
