import React from 'react';

export const TreasureChestIllustration = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <defs>
      <linearGradient id="wood-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#a0522d" />
        <stop offset="100%" stopColor="#654321" />
      </linearGradient>
      <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffd700" />
        <stop offset="100%" stopColor="#daa520" />
      </linearGradient>
       <radialGradient id="gold-sheen" cx="0.25" cy="0.25" r="0.4">
        <stop offset="0%" stopColor="white" stopOpacity={0.7}/>
        <stop offset="100%" stopColor="white" stopOpacity={0}/>
      </radialGradient>
    </defs>

    {/* Chest Body */}
    <rect x="25" y="90" width="150" height="80" rx="5" fill="url(#wood-gradient)" stroke="#3d2b1f" strokeWidth="2" />

    {/* Chest Lid */}
    <path d="M 25,90 C 25,40 175,40 175,90 Z" fill="url(#wood-gradient)" stroke="#3d2b1f" strokeWidth="2" />
    
    {/* Gold Trim */}
    <path d="M 25,90 C 25,40 175,40 175,90" fill="none" stroke="url(#gold-gradient)" strokeWidth="10" />
    <rect x="20" y="85" width="160" height="10" rx="3" fill="url(#gold-gradient)" stroke="#b8860b" strokeWidth="1" />
    <rect x="35" y="90" width="15" height="80" fill="url(#gold-gradient)" stroke="#b8860b" strokeWidth="1" />
    <rect x="150" y="90" width="15" height="80" fill="url(#gold-gradient)" stroke="#b8860b" strokeWidth="1" />
    
    {/* Lock Plate */}
    <rect x="80" y="100" width="40" height="40" rx="3" fill="url(#gold-gradient)" stroke="#b8860b" strokeWidth="1" />
    <rect x="80" y="100" width="40" height="40" rx="3" fill="url(#gold-sheen)" />

    {/* Keyholes */}
    <g fill="#20160f">
      {/* Top */}
      <circle cx="100" cy="110" r="4" />
      <rect x="98" y="113" width="4" height="6" />
      {/* Bottom Left */}
      <circle cx="90" cy="128" r="4" />
      <rect x="88" y="131" width="4" height="6" />
      {/* Bottom Right */}
      <circle cx="110" cy="128" r="4" />
      <rect x="108" y="131" width="4" height="6" />
    </g>
  </svg>
);
