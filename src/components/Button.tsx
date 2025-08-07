import { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
}

const Button = ({ variant = 'primary', size = 'medium', children, ...props }: Props) => {
  const baseClasses = 'text-white py-3 rounded-[8px] hover:opacity-80 hover:cursor-pointer transition-colors disabled:opacity-50 px-8 py-4';

  const variantClasses = {
    primary: 'bg-secondary',
    secondary: 'bg-main',
    danger: 'bg-red',
  };

  const sizeClasses = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;