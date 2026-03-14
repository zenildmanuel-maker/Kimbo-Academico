import React from 'react';

export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left Page (Vertical Bar of K) */}
      <path 
        d="M35 15C35 15 48 18 48 30V85C48 72 35 70 35 70V15Z" 
        fill="currentColor" 
        className="text-emerald-600"
      />
      
      {/* Right Page (Base for K Arms) */}
      <path 
        d="M52 30C52 18 65 15 65 15V70C65 70 52 72 52 85V30Z" 
        fill="currentColor" 
        className="text-red-600"
      />

      {/* K Diagonal Arms (Integrated into the book feel) */}
      <path 
        d="M48 45L70 25M48 55L70 75" 
        stroke="currentColor" 
        strokeWidth="10" 
        strokeLinecap="round"
        className="text-yellow-500"
      />

      {/* Spine of the book */}
      <rect x="48" y="20" width="4" height="65" fill="currentColor" className="text-stone-900" />
    </svg>
  );
}
