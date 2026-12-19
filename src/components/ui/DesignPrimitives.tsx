import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { useVault } from '../../context/VaultContext';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'coral';
  size?: 'sm' | 'md' | 'lg';
}

export const VaultButton: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-sm transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F04E3E]';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary: 'bg-[#151515] text-[#F5F4F0] hover:bg-[#2a2a2a] border border-[#151515]',
    coral: 'bg-[#F04E3E] text-white hover:bg-[#D93D2E] border border-[#F04E3E]',
    secondary: 'bg-[#ECEAE4] text-[#151515] hover:bg-[#E0DDD5] border border-[#E0DDD5]',
    outline: 'bg-white text-[#151515] border border-[#E0DDD5] hover:border-[#151515]',
    ghost: 'bg-transparent text-[#6E6D68] hover:text-[#151515] border border-transparent',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-sm px-5 py-2.5',
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </button>
  );
};

export const EditorialSectionHeading: React.FC<{
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
}> = ({ eyebrow, title, action }) => (
  <div className="flex items-end justify-between gap-4 pb-4 border-b border-[#E0DDD5]">
    <div>
      {eyebrow && (
        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8882] mb-1">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-xl sm:text-2xl font-medium text-[#151515] tracking-tight">
        {title}
      </h2>
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export const ToastContainer: React.FC = () => {
  const { toasts } = useVault();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-sm bg-[#151515] text-[#F5F4F0] text-xs font-mono shadow-lg border border-white/10"
        >
          {toast.tone === 'info' ? (
            <Info className="w-3.5 h-3.5 text-[#F5F4F0] shrink-0" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5 text-[#F04E3E] shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      ))}
    </div>
  );
};
