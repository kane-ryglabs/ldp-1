
'use client';

import React from 'react';
import Image from 'next/image';

interface ImgButtonProps {
  imageUrl: string;
  linkUrl: string;
  altText: string;
  width?: number;
  height?: number;
  className?: string;
}

const ImgButton: React.FC<ImgButtonProps> = ({ imageUrl, linkUrl, altText, width = 50, height = 50, className }) => {
  const handleClick = () => {
    window.open(linkUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <button onClick={handleClick} className={`focus:outline-none cursor-pointer ${className}`}>
      <Image src={imageUrl} alt={altText} width={width} height={height} />
    </button>
  );
};

export default ImgButton;
