import { theme } from '@/lib/theme';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  glass?: boolean;
}

export default function Card({ children, className = '', padding = 'md', glass = true }: CardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6 md:p-8',
    lg: 'p-8 md:p-10',
  };

  const baseClasses = glass 
    ? `bg-white border border-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.04)]` 
    : `bg-white border border-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.04)]`;

  return (
    <div className={`${baseClasses} rounded-[14px] hover:border-primary/40 hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)] ${theme.transition.all} ${paddingClasses[padding]} ${className}`}>
      {children}
    </div>
  );
}
