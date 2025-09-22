
import React from 'react';
import SocialBtn from '../ui/SocialBtn';
import GridImg from '../ui/GridImg';
import Image from 'next/image';
import LogoBtn from '../ui/LogoBtn';
import BackBtn from '../ui/BackBtn';

const Section2: React.FC = () => {
  const imageUrls = [
    '/img/IMG_1.png',
    '/img/IMG_2.png',
    '/img/IMG_3.png',
    '/img/IMG_4.png',
    '/img/IMG_5.png',
    '/img/IMG_6.png',
  ];

  return (
    <div className="flex flex-col items-center justify-around space-y-10 h-screen w-full relative snap-start">
      <Image src="/img/Megnet.png" alt="imgStick" width={150} height={300} className='absolute top-10 right-20' />
      <LogoBtn className='absolute top-10 left-20 ' />
      <BackBtn className='absolute top-30 left-20' />

      <SocialBtn middleButton="up" className='w-fit gap-20' />
      <GridImg imageUrls={imageUrls} />
    </div>
  );
};

export default Section2;
