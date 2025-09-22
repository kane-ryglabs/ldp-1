'use client'

import React from 'react';
import Button from './Button';

interface MainBtnProps {
  className?: string;
}

const MainBtn: React.FC<MainBtnProps> = ({ className }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Button imageUrl="/img/gallerybtn.png" linkUrl="#" altText="Gallery" width={150} height={250}/>
      <div className="mb-30">
        <Button imageUrl="/img/livebtn.png" linkUrl="#" altText="Live" width={250} height={250}/>
      </div>
      <Button imageUrl="/img/gamebtn.png" linkUrl="#" altText="Game" width={150} height={250} />
    </div>
  );
};

export default MainBtn;
