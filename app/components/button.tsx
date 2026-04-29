import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ButtonVariant = "primary" | "outline";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  withArrow?: boolean;
  onClick?: () => void;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-[#382612] bg-[#382612] text-white shadow-sm hover:bg-[#4a3219] hover:border-[#4a3219]",
  outline:
    "border border-[#382612] bg-white text-[#382612] hover:bg-[#382612]/5 hover:border-[#382612]",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  withArrow = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-12 w-full items-center justify-center rounded-md px-5 text-[12px] font-medium leading-none whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40 ${variantClasses[variant]} ${className}`}
    >
      <span>{children}</span>
      {withArrow ? (
        <ArrowRight aria-hidden="true" className="ml-3 h-4 w-4" strokeWidth={2} />
      ) : null}
    </button>
  );
}
