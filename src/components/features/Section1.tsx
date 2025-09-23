
'use client';

import React, { useState } from 'react';
import LogoBtn from '../ui/LogoBtn';
import MainBtn from '../ui/MainBtn';
import SocialBtn from '../ui/SocialBtn';
import Image from 'next/image';

const Section1: React.FC = () => {
  const [isMagnetActive, setIsMagnetActive] = useState(false);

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
    <div className="relative flex flex-col items-center justify-around space-y-2 h-screen w-full overflow-hidden m-0 p-0 snap-start bg-gradient-to-br from-gray-900 via-black to-gray-800">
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
