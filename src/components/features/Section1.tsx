
'use client';

import React, { useState, useMemo } from 'react';
import LogoBtn from '../ui/LogoBtn';
import MainBtn from '../ui/MainBtn';
import SocialBtn from '../ui/SocialBtn';
import Image from 'next/image';

// Danh sách các ảnh MEME
const memeImages = [
  '/MEME (24).png',
  '/MEME (25).png',
  '/MEME (26).png',
  '/MEME (27).png',
  '/MEME (28).png',
  '/MEME (29).png',
  '/MEME (30).png',
];

const Section1: React.FC = () => {
  const [isMagnetActive, setIsMagnetActive] = useState(false);

  // Tạo vị trí ngẫu nhiên cho các ảnh MEME (chỉ tạo 1 lần)
  const memePositions = useMemo(() => {
    return memeImages.map((img, index) => ({
      image: img,
      top: Math.random() * 60 + 10, // 10-70%
      left: Math.random() * 80 + 10, // 10-90%
      size: Math.random() * 50 + 80, // 80-130px
      rotation: Math.random() * 360, // 0-360 độ
      delay: index * 0.5, // Delay animation
      duration: Math.random() * 3 + 4, // 4-7s
    }));
  }, []);

  const handleMagnetMouseDown = () => {
    setIsMagnetActive(true);
  };

  const handleMagnetMouseUp = () => {
    setIsMagnetActive(false);
  };

  const handleMagnetMouseLeave = () => {
    setIsMagnetActive(false);
  };

  return (
    <div className="relative flex flex-col items-center justify-around space-y-2 h-screen w-full overflow-hidden m-0 p-0 snap-start">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-500/10 via-transparent to-transparent"></div>

      <div className={`flex flex-col items-center justify-between space-y-15 transition-all duration-3000 ${isMagnetActive ? 'transform translate-x-[50vw] translate-y-[20vh] scale-50 opacity-50' : ''
        }`}>
        <LogoBtn className={`scale-300 transition-all duration-3000 ${isMagnetActive ? 'transform translate-x-[50vw] translate-y-[20vh] scale-75 opacity-30' : ''
          }`} />
        <Image
          src="/img/evstick.png"
          alt="imgStick"
          width={550}
          height={300}
          className={`transition-all duration-3000 drop-shadow-2xl ${isMagnetActive ? 'transform translate-x-[50vw] translate-y-[20vh] scale-50 opacity-30' : ''
            }`}
        />
      </div>

      <MainBtn className={`w-fit transition-all duration-3000 ${isMagnetActive ? 'transform translate-x-[50vw] translate-y-[10vh] scale-75 opacity-30' : ''
        }`} />

      <Image
        src="/img/Group.png"
        alt="imgStick"
        width={200}
        height={300}
        className={`absolute bottom-40 left-1/2 -translate-x-1/2 transition-all duration-3000 drop-shadow-xl ${isMagnetActive ? 'transform translate-x-[25vw] translate-y-[-5vh] scale-75 opacity-30' : ''
          }`}
      />

      {/* Các ảnh MEME bay lơ lửng */}
      {memePositions.map((meme, index) => {
        // Vị trí nam châm: right-10 (2.5rem) và bottom-40 (10rem)
        // Chuyển đổi sang vị trí cố định để tất cả ảnh hút về đúng điểm nam châm
        return (
          <div
            key={index}
            className={`absolute pointer-events-none transition-all ease-out ${isMagnetActive ? 'duration-2000' : ''
              }`}
            style={{
              top: isMagnetActive ? 'calc(100% - 10rem)' : `${meme.top}%`,
              left: isMagnetActive ? 'calc(100% - 2.5rem)' : `${meme.left}%`,
              animationDelay: isMagnetActive ? '0s' : `${meme.delay}s`,
              animationDuration: isMagnetActive ? '0s' : `${meme.duration}s`,
              animation: isMagnetActive ? 'none' : 'float infinite ease-in-out',
              transform: isMagnetActive
                ? `translate(-50%, -50%) scale(0.2) rotate(${meme.rotation + 720}deg)`
                : `translate(0, 0) rotate(${meme.rotation}deg)`,
              opacity: isMagnetActive ? 0.3 : 0.8,
              zIndex: isMagnetActive ? 5 : 1,
              transition: isMagnetActive
                ? 'all 2s cubic-bezier(0.34, 1.56, 0.64, 1)'
                : 'all 0.3s ease-out',
            }}
          >
            <Image
              src={meme.image}
              alt={`meme-${index}`}
              width={meme.size}
              height={meme.size}
              className="drop-shadow-lg object-contain"
            />
          </div>
        );
      })}

      <Image
        src="/img/Megnet.png"
        alt="imgMagnet"
        width={200}
        height={300}
        className={`absolute bottom-40 right-10 cursor-pointer transition-all z-10 duration-1000 drop-shadow-2xl ${isMagnetActive ? 'scale-125 animate-pulse magnet-active' : 'hover:scale-110 hover:drop-shadow-[0_0_30px_rgba(34,197,94,0.5)]'
          }`}
        onMouseDown={handleMagnetMouseDown}
        onMouseUp={handleMagnetMouseUp}
        onMouseLeave={handleMagnetMouseLeave}
      />

      <SocialBtn className={`w-fit gap-20 transition-all duration-3000 ${isMagnetActive ? 'transform translate-x-[40vw] translate-y-[-5vh] scale-75 opacity-30' : ''
        }`} />
    </div>
  );
};

export default Section1;
