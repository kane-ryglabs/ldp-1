'use client';

import React from 'react';

interface NameProps {
  name: string;
  className?: string;
  gradient?: boolean;
}

const Name: React.FC<NameProps> = ({ name, className, gradient = false }) => {
  const baseClasses = 'text-xl font-bold';
  const gradientClasses = gradient
    ? 'bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent'
    : '';

  const combinedClasses = [baseClasses, gradientClasses, className].filter(Boolean).join(' ');

  return <h2 className={combinedClasses}>{name}</h2>;
};

export default Name;
