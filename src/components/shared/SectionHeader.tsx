import { ReactNode } from "react";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  children?: ReactNode;
}

const SectionHeader = ({ label, title, description, align = "left", children }: SectionHeaderProps) => {
  return (
    <div className={`mb-16 ${align === "center" ? "text-center" : ""}`}>
      {label && (
        <div className="flex items-center gap-3 mb-4" style={align === "center" ? { justifyContent: "center" } : {}}>
          <div className="accent-line" />
          <span className="text-primary text-sm font-medium tracking-widest uppercase font-display">
            {label}
          </span>
        </div>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed" style={align === "center" ? { margin: "0 auto" } : {}}>
          {description}
        </p>
      )}
      {children}
    </div>
  );
};

export default SectionHeader;
