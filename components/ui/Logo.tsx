import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showText = true }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={sizeClasses[size]}>
        <Image
          src="/logo.png"
          alt="Ritra Logistics Logo"
          width={40}
          height={40}
          className="w-full h-full object-contain"
        />
      </div>
      {showText && (
        <span className="font-bold text-xl text-gray-800">Ritra Logistics</span>
      )}
    </div>
  );
};

export default Logo;
