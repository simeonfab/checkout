import { ButtonHTMLAttributes, ReactNode } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet" | "danger";
};

const styles = {
  primary: "bg-leaf text-white shadow-soft hover:bg-[#2f6258]",
  secondary: "border border-ink/15 bg-white text-ink hover:bg-mist/70",
  quiet: "bg-transparent text-ink/75 hover:bg-mist",
  danger: "border border-clay/30 bg-white text-clay hover:bg-clay/10"
};

export function PrimaryButton({
  children,
  className = "",
  variant = "primary",
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      className={`min-h-12 rounded-lg px-5 py-3 text-center text-base font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
