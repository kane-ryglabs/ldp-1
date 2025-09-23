'use client';

import React from 'react';

interface LiveBadgeProps {
  background?: 'red' | 'transparent';
  className?: string;
}

const LiveBadge: React.FC<LiveBadgeProps> = ({ background = 'red', className }) => {
  return (
    <div className={`flex items-center ${background === 'red' ? 'bg-red-500 text-white' : 'bg-transparent text-red-500'}  text-xs font-bold px-2 py-1 rounded-full ${className}`}>
      <div className={`w-2 h-2 ${background === 'red' ? 'bg-white' : 'bg-red-500'} rounded-full mr-1 animate-opacity-pulse`}></div>
      LIVE
    </div>
  );
};

export default LiveBadge;