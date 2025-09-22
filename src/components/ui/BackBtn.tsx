'use client'
import React from 'react';
import Button from './Button';

interface BackBtnProps {
  className?: string;
}

const BackBtn: React.FC<BackBtnProps> = ({ className }) => {
  return (
    <Button imageUrl="/img/backbtn.png" linkUrl="javascript:history.back()" altText="Back" className={className} width={120} height={100}/>
  );
};

export default BackBtn;
