'use client';

import React from 'react';
import { Eye } from 'lucide-react';

interface OnlineStatusProps {
  isOnline: boolean;
  className?: string;
}

const OnlineStatus: React.FC<OnlineStatusProps> = ({ isOnline, className }) => {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      {isOnline ? (
        <>
          <div className='flex items-center gap-1'>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <p className="text-sm text-green-500">Online</p>
          </div>
          <Eye fill='oklch(72.3% 0.219 149.579)' color='black' size={16} strokeWidth={1}/>
        </>
      ) : (
        <p className="text-sm text-gray-400">Offline</p>
      )}
    </div>
  );
};

export default OnlineStatus;