'use client';

import { Copy } from 'lucide-react';
import { useState, useEffect } from 'react';
import Toast from './Toast';

interface AddressProps {
  address: string;
  className?: string;
  format?: 'full' | 'short';
}

const Address: React.FC<AddressProps> = ({ address, className, format = 'full' }) => {
  const [showToast, setShowToast] = useState(false);
  const shortAddress = `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  const displayAddress = format === 'short' ? shortAddress : address;

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 2000); // Hide after 2 seconds
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <p className="text-sm text-black truncate">{displayAddress}</p>
      <button onClick={handleCopy} className="ml-2 cursor-pointer">
        <Copy size={16} color='black' />
      </button>
      <Toast message="Address copied!" show={showToast} />
    </div>
  );
};

export default Address;
