'use client'

import React from 'react';
import Button from './Button';

interface LogoBtnProps {
  className?: string;
}

const LogoBtn: React.FC<LogoBtnProps> = ({ className }) => {
  return (
    <Button imageUrl="/img/logo.png" linkUrl="/" altText="Logo" width={250} height={50} className={className} />
  );
};

export default LogoBtn;
