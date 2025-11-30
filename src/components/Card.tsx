import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
}

const Card: React.FC<CardProps> = ({ children, className = '', gradient = false }) => {
  return (
    <div className={`${gradient ? 'gradient-border' : 'bg-white rounded-2xl'} p-8 shadow-2xl ${className}`}>
      {children}
    </div>
  );
};

export default Card;