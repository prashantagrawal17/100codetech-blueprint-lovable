import { ReactNode } from "react";

interface CTAButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline";
  onClick?: () => void;
  className?: string;
}

const CTAButton = ({ children, variant = "primary", onClick, className = "" }: CTAButtonProps) => {
  const base = "inline-flex items-center justify-center px-8 py-3.5 font-display font-medium text-sm tracking-wide rounded-lg transition-all duration-[240ms] cursor-pointer";
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 glow-accent",
    outline: "border border-border text-foreground hover:border-primary/50 hover:text-primary",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default CTAButton;
