import { ReactNode } from "react";

interface SquareCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
}

const SquareCard = ({ title, description, icon, className = "" }: SquareCardProps) => {
  return (
    <div className={`surface-card p-8 hover-elevate group ${className}`}>
      {icon && (
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary/20 transition-colors duration-[240ms]">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-display font-semibold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
    </div>
  );
};

export default SquareCard;
