import React from 'react';

export const OpenedTreasureChestIllustration = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <defs>
      <linearGradient id="opened-wood-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#a0522d" />
        <stop offset="100%" stopColor="#654321" />
      </linearGradient>
      <linearGradient id="opened-gold-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffd700" />
        <stop offset="100%" stopColor="#daa520" />
      </linearGradient>
      <radialGradient id="glow-gradient" cx="0.5" cy="0.5" r="0.5" fx="0.5" fy="0.5">
        <stop offset="0%" stopColor="rgba(255, 255, 224, 0.9)" />
        <stop offset="50%" stopColor="rgba(255, 215, 0, 0.5)" />
        <stop offset="100%" stopColor="rgba(160, 82, 45, 0)" />
      </radialGradient>
    </defs>
    
    {/* Glow from inside */}
    <ellipse cx="100" cy="95" rx="60" ry="30" fill="url(#glow-gradient)" />

    {/* Chest Body */}
    <rect x="25" y="90" width="150" height="80" rx="5" fill="url(#opened-wood-gradient)" stroke="#3d2b1f" strokeWidth="2" />
    
    {/* Gold Trim on Body */}
    <rect x="35" y="90" width="15" height="80" fill="url(#opened-gold-gradient)" stroke="#b8860b" strokeWidth="1" />
    <rect x="150" y="90" width="15" height="80" fill="url(#opened-gold-gradient)" stroke="#b8860b" strokeWidth="1" />
    <rect x="20" y="85" width="160" height="10" rx="3" fill="url(#opened-gold-gradient)" stroke="#b8860b" strokeWidth="1" />

    {/* Opened Lid */}
    <g transform="rotate(-70 25 90)">
        <path d="M 25,90 C 25,40 175,40 175,90 Z" fill="url(#opened-wood-gradient)" stroke="#3d2b1f" strokeWidth="2" />
        <path d="M 25,90 C 25,40 175,40 175,90" fill="none" stroke="url(#opened-gold-gradient)" strokeWidth="10" />
    </g>

    {/* Lock Plate */}
    <rect x="80" y="100" width="40" height="40" rx="3" fill="url(#opened-gold-gradient)" stroke="#b8860b" strokeWidth="1" />

    {/* Keyholes (open) */}
    <g fill="#FFFFE0" opacity="0.8">
      <circle cx="100" cy="110" r="2.5" />
      <circle cx="90" cy="128" r="2.5" />
      <circle cx="110" cy="128" r="2.5" />
    </g>
  </svg>
);
