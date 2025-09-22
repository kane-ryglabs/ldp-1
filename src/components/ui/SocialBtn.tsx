'use client'

import React from 'react';
import Button from './Button';

interface SocialBtnProps {
  middleButton?: 'up' | 'down';
  className?: string;
}

const SocialBtn: React.FC<SocialBtnProps> = ({ middleButton = 'down', className }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Button imageUrl="/img/Dex.png" linkUrl="#" altText="Dex" width={60} height={80}/>
      <div className={middleButton === 'up' ? 'mb-8' : 'mt-8'}>
        <Button imageUrl="/img/X.png" linkUrl="#" altText="X" width={60} height={80}/>
      </div>
      <Button imageUrl="/img/pumpbtn.png" linkUrl="#" altText="Pump" width={60} height={80}/>
    </div>
  );
};

export default SocialBtn;
