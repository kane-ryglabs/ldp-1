
import React from 'react';
import Image from 'next/image';

interface GridImgProps {
  imageUrls: string[];
}

const GridImg: React.FC<GridImgProps> = ({ imageUrls }) => {
  return (
    <div className="grid grid-cols-3 grid-rows-2 gap-4">
      {imageUrls.map((url, index) => (
        <div key={index} className="relative w-full h-60 overflow-hidden rounded-lg cursor-pointer group transition-all duration-500 ease-in-out hover:shadow-2xl hover:shadow-yellow-400/50">
          {/* Background light effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-transparent to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"></div>

          {/* Spotlight effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,0,0.3)_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"></div>

          {/* Glow border effect */}
          <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-yellow-400/60 transition-all duration-500 ease-in-out"></div>

          <Image
            src={url}
            alt={`Grid image ${index + 1}`}
            width={300}
            height={200}
            className="relative z-10 w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
          />
        </div>
      ))}
    </div>
  );
};

export default GridImg;
