import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "font-hand font-bold rounded-full transition-all active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-camera-accent text-white shadow-md hover:brightness-110",
    secondary: "bg-white text-camera-dark border-2 border-camera-dark shadow-sm hover:bg-gray-50",
    danger: "bg-red-500 text-white shadow-sm hover:bg-red-600",
    ghost: "bg-transparent text-camera-dark hover:bg-black/5",
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-lg",
    lg: "px-6 py-3 text-xl",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};