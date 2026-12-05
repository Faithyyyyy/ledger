import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline";
};

const Button = ({
  variant = "outline",
  className = "",
  type = "button",
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={`inline-flex min-h-[clamp(2.75rem,3.4375vw,5.5rem)] items-center justify-center border border-[#0B3D2E] px-[clamp(0.875rem,1.09375vw,1.75rem)] text-[clamp(0.875rem,1.09375vw,1.75rem)] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B3D2E] disabled:cursor-not-allowed disabled:opacity-50 ${
      variant === "primary"
        ? "bg-[#0B3D2E] text-white hover:bg-[#15523F]"
        : "bg-white text-[#0B3D2E] hover:bg-[#E7EDE8]"
    } ${className}`}
    {...props}
  />
);

export default Button;
