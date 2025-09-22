
import React from 'react';
import Image from 'next/image';

interface GridImgProps {
  imageUrls: string[];
}

const GridImg: React.FC<GridImgProps> = ({ imageUrls }) => {
  return (
    <div className="grid grid-cols-3 grid-rows-2 gap-4">
      {imageUrls.map((url, index) => (
        <div key={index} className="relative w-full h-60 overflow-hidden rounded-lg cursor-pointer group transition-shadow duration-300 ease-in-out hover:shadow-2xl">
          <Image
            src={url}
            alt={`Grid image ${index + 1}`}
            width={300}
            height={200}
            className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
          />
        </div>
      ))}
    </div>
  );
};

export default GridImg;
