'use client';
import React, { useState, useEffect } from 'react';
import { Eye } from 'lucide-react';

interface ViewerCountProps {
  count: number;
  shorthand?: boolean;
  icon?: 'red-circle' | 'red-eye' | React.ReactNode;
  className?: string;
  showText?: boolean;
  textClassName?: string;
  simulate?: boolean;
}

const ViewerCount: React.FC<ViewerCountProps> = ({ count, shorthand = false, icon, className, showText = false, textClassName, simulate = false }) => {
  const [currentCount, setCurrentCount] = useState(simulate ? 1000 : count);
  const [isGoingUp, setIsGoingUp] = useState(true);

  useEffect(() => {
    if (simulate) {
      const interval = setInterval(() => {
        setCurrentCount(prevCount => {
          let nextCount;
          // Main trend direction
          if (isGoingUp) {
            // Usually go up
            if (Math.random() < 0.8) { // 80% chance to go up
              nextCount = prevCount + Math.floor(Math.random() * 15);
            } else { // 20% chance to go down
              nextCount = prevCount - Math.floor(Math.random() * 14);
            }
          } else { // Main trend is down
            // Usually go down
            if (Math.random() < 0.7) { // 70% chance to go down
              nextCount = prevCount - Math.floor(Math.random() * 15);
            } else { // 30% chance to go up
              nextCount = prevCount + Math.floor(Math.random() * 13);
            }
          }

          // Clamp the values and change direction at the boundaries
          if (nextCount >= 4000) {
            setIsGoingUp(false);
            nextCount = 4000;
          } else if (nextCount <= 1000) {
            setIsGoingUp(true);
            nextCount = 1000;
          }

          return nextCount;
        });
      }, 600); // A slightly longer interval might feel more natural

      return () => clearInterval(interval);
    } else {
      setCurrentCount(count); // If simulation is off, use the prop value
    }
  }, [simulate, isGoingUp, count]);

  const formatCount = (num: number) => {
    if (shorthand) {
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
      } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
      }
    }
    return num.toLocaleString();
  };

  const renderIcon = () => {
    if (icon === 'red-circle') {
      return <div className="w-4 h-4 bg-red-500 rounded-full mr-1"></div>;
    } else if (icon === 'red-eye') {
      return <Eye fill='oklch(63.7% 0.237 25.331)' color='black' size={16} strokeWidth={1}/>
    } else if (icon) {
      return <span className="mr-1">{icon}</span>;
    }
    return null;
  };

  return (
    <div className={`flex items-center gap-1 text-sm ${className}`}>
      {renderIcon()}
      <span>{formatCount(currentCount)}{showText && <span className={textClassName}> viewers</span>}</span>
    </div>
  );
};

export default ViewerCount;