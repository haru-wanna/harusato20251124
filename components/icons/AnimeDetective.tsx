
import React from 'react';

export const AnimeDetective = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 300 350"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="xMidYMax meet"
  >
    <defs>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
        <feOffset dx="1" dy="1" result="offsetblur" />
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.3" />
        </feComponentTransfer>
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <linearGradient id="hatGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#8D6E63" />
        <stop offset="100%" stopColor="#6D4C41" />
      </linearGradient>
    </defs>

    <g filter="url(#shadow)">
      
      {/* --- Boy Detective --- */}
      
      {/* Cape/Coat Back */}
      <path d="M 70,150 Q 150,140 230,150 L 250,350 L 50,350 Z" fill="#8D6E63" />
      <path d="M 70,150 Q 150,180 230,150 L 230,220 Q 150,250 70,220 Z" fill="#A1887F" /> {/* Capelet */}
      
      {/* Shirt/Body */}
      <path d="M 110,150 L 110,350 L 190,350 L 190,150 Z" fill="#D7CCC8" />
      {/* Stripes on shirt */}
      <path d="M 110,200 H 190" stroke="#A1887F" strokeWidth="5" opacity="0.5"/>
      <path d="M 110,240 H 190" stroke="#A1887F" strokeWidth="5" opacity="0.5"/>
      <path d="M 110,280 H 190" stroke="#A1887F" strokeWidth="5" opacity="0.5"/>

      {/* Collar Bow */}
      <path d="M 135,160 L 125,175 L 150,180 L 175,175 L 165,160 Z" fill="#5D4037" />
      <circle cx="150" cy="170" r="5" fill="#3E2723" />

      {/* Head */}
      <g transform="translate(0, -10)">
        {/* Face */}
        <path d="M 100,80 Q 100,140 150,150 Q 200,140 200,80" fill="#FFE0B2" />
        <path d="M 100,80 L 200,80 L 200,100 L 100,100 Z" fill="#FFE0B2" /> {/* Forehead filler */}

        {/* Ears */}
        <circle cx="95" cy="100" r="10" fill="#FFE0B2" />
        <circle cx="205" cy="100" r="10" fill="#FFE0B2" />

        {/* Hair */}
        <path d="M 95,80 Q 110,100 120,90 Q 130,110 150,100 Q 170,110 180,90 Q 190,100 205,80" fill="#BCAAA4" stroke="#8D6E63" strokeWidth="2" />

        {/* Hat (Deerstalker) */}
        <path d="M 90,80 Q 150,40 210,80" fill="url(#hatGradient)" stroke="#5D4037" strokeWidth="2" />
        <path d="M 90,80 Q 150,100 210,80" fill="#6D4C41" /> {/* Brim */}
        <path d="M 140,50 Q 150,45 160,50" stroke="#5D4037" strokeWidth="2" fill="none" /> {/* Tie on top */}
        <path d="M 150,45 L 150,40" stroke="#5D4037" strokeWidth="2" />
        <ellipse cx="150" cy="40" rx="10" ry="5" fill="#D84315" /> {/* Ribbon/Bow on hat */}

        {/* Face Features */}
        {/* Eyes */}
        <g fill="#4FC3F7">
           <ellipse cx="120" cy="110" rx="8" ry="10" />
           <ellipse cx="180" cy="110" rx="8" ry="10" />
        </g>
        <g fill="white"> {/* Eye sparkles */}
           <circle cx="118" cy="106" r="3" />
           <circle cx="122" cy="112" r="1.5" />
           <circle cx="178" cy="106" r="3" />
           <circle cx="182" cy="112" r="1.5" />
        </g>
        
        {/* Mouth (Cat mouth :3 style) */}
        <path d="M 142,130 Q 150,135 158,130" stroke="#8D6E63" strokeWidth="2" fill="none" strokeLinecap="round" />
        
        {/* Blush */}
        <ellipse cx="110" cy="125" rx="5" ry="2" fill="#FFAB91" opacity="0.6" />
        <ellipse cx="190" cy="125" rx="5" ry="2" fill="#FFAB91" opacity="0.6" />
      </g>

      {/* --- Corgi Dog (On Shoulder/Right Side) --- */}
      <g transform="translate(180, 180) scale(0.7)">
        {/* Body */}
        <ellipse cx="50" cy="50" rx="40" ry="35" fill="#FFA726" />
        <ellipse cx="50" cy="65" rx="25" ry="20" fill="white" /> {/* Chest */}
        
        {/* Head */}
        <path d="M 20,20 Q 50,-10 80,20 Q 90,50 50,60 Q 10,50 20,20 Z" fill="#FFA726" />
        <path d="M 40,20 L 60,20 L 50,50 Z" fill="white" opacity="0.8" /> {/* Stripe */}
        
        {/* Ears */}
        <path d="M 25,20 L 15,-10 L 40,10 Z" fill="#FFA726" stroke="#F57C00" strokeWidth="2"/>
        <path d="M 75,20 L 85,-10 L 60,10 Z" fill="#FFA726" stroke="#F57C00" strokeWidth="2"/>
        
        {/* Face */}
        <circle cx="40" cy="35" r="4" fill="#3E2723" /> {/* Eye */}
        <circle cx="60" cy="35" r="4" fill="#3E2723" /> {/* Eye */}
        <circle cx="50" cy="45" r="3" fill="black" /> {/* Nose */}
        <path d="M 50,48 L 50,52" stroke="black" strokeWidth="1" />
        <path d="M 45,52 Q 50,55 55,52" stroke="black" strokeWidth="1" fill="none" />
        
        {/* Collar */}
        <path d="M 30,60 Q 50,70 70,60" stroke="#D32F2F" strokeWidth="4" fill="none" />
        <circle cx="50" cy="65" r="5" fill="#FFD700" stroke="#B8860B" strokeWidth="1" /> {/* Tag */}
        
        {/* Paws */}
        <ellipse cx="20" cy="70" rx="8" ry="6" fill="white" stroke="#FFA726" strokeWidth="1" />
        <ellipse cx="80" cy="70" rx="8" ry="6" fill="white" stroke="#FFA726" strokeWidth="1" />
      </g>

      {/* --- Magnifying Glass (Held in hand) --- */}
      <g transform="translate(20, 130) rotate(-10)">
        <rect x="45" y="100" width="10" height="40" rx="5" fill="#5D4037" /> {/* Handle */}
        <circle cx="50" cy="70" r="35" stroke="#9E9E9E" strokeWidth="6" fill="rgba(255,255,255,0.3)" /> {/* Glass rim/lens */}
        <path d="M 35,60 L 45,50" stroke="white" strokeWidth="2" opacity="0.6" /> {/* Glare */}
        <circle cx="50" cy="125" r="8" fill="#FFE0B2" /> {/* Hand holding it */}
        <path d="M 48,100 L 52,100" stroke="#5D4037" strokeWidth="2" />
        {/* Heart decoration on handle */}
        <path d="M 45,105 L 50,110 L 55,105" stroke="#FF5252" strokeWidth="2" fill="none" transform="scale(0.5) translate(45, 100)" />
      </g>

    </g>
  </svg>
);
