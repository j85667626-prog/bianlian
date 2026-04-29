import React from 'react';

// Central Mask Base that looks like a real 3D painted face with eye holes
const MaskBase = ({ children, color, className, ...props }: any) => (
  <svg viewBox="0 0 100 140" className={className} style={{ filter: 'drop-shadow(0px 10px 20px rgba(0,0,0,0.6))', ...props.style }} {...props}>
    <defs>
      {/* Eyeholes mask to let the user's real eyes show through in AR */}
      <mask id="eye-holes">
        <rect width="100" height="140" fill="white" />
        <ellipse cx="30" cy="58" rx="10" ry="5" fill="black" />
        <ellipse cx="70" cy="58" rx="10" ry="5" fill="black" />
      </mask>
      
      {/* Subtle 3D gradient for the mask surface */}
      <radialGradient id={`baseGrad-${color.replace('#','')}`} cx="50%" cy="50%" r="60%">
        <stop offset="30%" stopColor={color} />
        <stop offset="80%" stopColor={color} stopOpacity="0.9" />
        <stop offset="100%" stopColor="#111" stopOpacity="0.9" />
      </radialGradient>
      
      {/* 3D Highlight Gradient */}
      <linearGradient id="highlight" x1="0%" y1="0%" x2="100%" y2="100%">
         <stop offset="0%" stopColor="white" stopOpacity="0.3" />
         <stop offset="50%" stopColor="white" stopOpacity="0" />
         <stop offset="100%" stopColor="black" stopOpacity="0.5" />
      </linearGradient>

      {/* A more realistic face contour with cheekbones and chin */}
      <clipPath id="face-shape">
        <path d="M 50 2 C 85 5, 98 35, 93 75 C 90 105, 75 135, 50 138 C 25 135, 10 105, 7 75 C 2 35, 15 5, 50 2 Z" />
      </clipPath>
    </defs>
    
    <g clipPath="url(#face-shape)" mask="url(#eye-holes)">
      {/* Base skin */}
      <path d="M 0 0 L 100 0 L 100 140 L 0 140 Z" fill={`url(#baseGrad-${color.replace('#','')})`} />
      
      {children}
      
      {/* Universal eye cutouts outline */}
      <ellipse cx="30" cy="58" rx="12" ry="7" fill="none" stroke="#111" strokeWidth="2.5" opacity="0.8" />
      <ellipse cx="70" cy="58" rx="12" ry="7" fill="none" stroke="#111" strokeWidth="2.5" opacity="0.8" />
      
      {/* Inner corner of eye */}
      <path d="M 18 58 Q 15 58, 16 60 Q 20 62, 22 58 Z" fill="#fff" opacity="0.6"/>
      <path d="M 82 58 Q 85 58, 84 60 Q 80 62, 78 58 Z" fill="#fff" opacity="0.6"/>

      {/* 3D highlight on nose bridge and forehead */}
      <path d="M 46 20 C 46 50, 48 80, 50 90 C 52 80, 54 50, 54 20" fill="#fff" opacity="0.25" filter="blur(3px)" />
      
      {/* Highlight/Shadow Overlay layer for overall 3D volume */}
      <path d="M 0 0 L 100 0 L 100 140 L 0 140 Z" fill="url(#highlight)" style={{ mixBlendMode: 'overlay' }} />
    </g>
  </svg>
);

export const RedMask = (props: any) => (
  <MaskBase color="#d32f2f" {...props}>
    {/* Wrinkles / Forehead details */}
    <path d="M 50 8 L 44 26 L 50 42 L 56 26 Z" fill="#111" />
    <path d="M 50 12 L 47 26 L 50 38 L 53 26 Z" fill="#fff" />
    
    <path d="M 35 25 Q 50 35, 65 25" stroke="#111" strokeWidth="1.5" fill="none" opacity="0.5"/>
    <path d="M 30 18 Q 50 28, 70 18" stroke="#111" strokeWidth="1.5" fill="none" opacity="0.5"/>

    {/* Black bat-shaped patches around eyes */}
    <path d="M 12 45 C 28 35, 45 42, 45 58 C 45 78, 25 82, 8 65 C 5 60, 5 50, 12 45 Z" fill="#111" />
    <path d="M 88 45 C 72 35, 55 42, 55 58 C 55 78, 75 82, 92 65 C 95 60, 95 50, 88 45 Z" fill="#111" />
    
    {/* White accents inside eye patches */}
    <path d="M 16 50 C 26 44, 40 50, 40 58 C 40 70, 25 72, 16 58 Z" fill="#fff" />
    <path d="M 84 50 C 74 44, 60 50, 60 58 C 60 70, 75 72, 84 58 Z" fill="#fff" />
    
    {/* Elaborate black cheeks with curls */}
    <path d="M 10 85 C 20 75, 40 92, 45 82 C 43 88, 30 98, 15 95" fill="#111" />
    <path d="M 90 85 C 80 75, 60 92, 55 82 C 57 88, 70 98, 85 95" fill="#111" />
    <path d="M 18 100 Q 30 90, 42 105 Q 30 100, 22 108" fill="#111" />
    <path d="M 82 100 Q 70 90, 58 105 Q 70 100, 78 108" fill="#111" />
    
    {/* Mouth area (bold black contour with red lip) */}
    <path d="M 32 110 C 50 90, 68 110, 50 125 Z" fill="#111" />
    <path d="M 38 112 C 50 102, 62 112, 50 118 Z" fill="#fff" />
    <path d="M 42 114 C 50 110, 58 114, 50 116 Z" fill="#d32f2f" />
  </MaskBase>
);

export const BlackMask = (props: any) => (
  <MaskBase color="#1a1a1a" {...props}>
    {/* White butterfly shape over eyes */}
    <path d="M 4 40 C 25 20, 45 42, 45 60 C 45 85, 20 90, 4 60 Z" fill="#fff" />
    <path d="M 96 40 C 75 20, 55 42, 55 60 C 55 85, 80 90, 96 60 Z" fill="#fff" />
    
    {/* Pink/Red inner eye patches */}
    <path d="M 12 46 C 28 32, 40 48, 40 60 C 35 72, 18 72, 12 58 Z" fill="#e91e63" />
    <path d="M 88 46 C 72 32, 60 48, 60 60 C 65 72, 82 72, 88 58 Z" fill="#e91e63" />
    
    {/* Forehead pattern (white and pink crescent) */}
    <path d="M 35 15 C 50 5, 65 15, 50 32 C 45 28, 40 25, 35 25 Z" fill="#fff" />
    <path d="M 40 18 C 50 10, 60 18, 50 28 Z" fill="#e91e63" />
    <path d="M 45 20 C 50 15, 55 20, 50 25 Z" fill="#1a1a1a" />
    
    {/* Jaw/Cheek lines */}
    <path d="M 15 90 C 25 80, 40 100, 35 108 C 25 105, 10 95, 15 90 Z" fill="#fff" />
    <path d="M 85 90 C 75 80, 60 100, 65 108 C 75 105, 90 95, 85 90 Z" fill="#fff" />
    
    {/* Mouth area red */}
    <path d="M 28 110 C 50 90, 72 110, 50 128 Z" fill="#d32f2f" stroke="#fff" strokeWidth="2.5" />
    <path d="M 36 112 C 50 102, 64 112, 50 120 Z" fill="#fff" />
    <path d="M 42 115 C 50 110, 58 115, 50 118 Z" fill="#1a1a1a" />
  </MaskBase>
);

export const BlueMask = (props: any) => (
  <MaskBase color="#1565c0" {...props}>
    {/* Forehead Yellow fire */}
    <path d="M 50 5 L 35 30 L 50 45 L 65 30 Z" fill="#ffeb3b" />
    <path d="M 50 12 L 42 30 L 50 40 L 58 30 Z" fill="#d32f2f" />
    <path d="M 50 20 L 46 30 L 50 35 L 54 30 Z" fill="#111" />
    
    {/* Eyes: Black & White & Red patterns */}
    <path d="M 5 35 C 30 15, 48 40, 45 58 C 40 85, 15 70, 5 60 Z" fill="#111" />
    <path d="M 95 35 C 70 15, 52 40, 55 58 C 60 85, 85 70, 95 60 Z" fill="#111" />
    
    <path d="M 12 40 C 35 22, 42 48, 40 58 C 35 70, 18 68, 12 55 Z" fill="#fff" />
    <path d="M 88 40 C 65 22, 58 48, 60 58 C 65 70, 82 68, 88 55 Z" fill="#fff" />
    
    <path d="M 18 45 C 30 35, 38 48, 35 55 C 30 60, 20 58, 18 50 Z" fill="#d32f2f" />
    <path d="M 82 45 C 70 35, 62 48, 65 55 C 70 60, 80 58, 82 50 Z" fill="#d32f2f" />

    {/* Flame/Spike cheeks */}
    <path d="M 12 85 C 25 75, 40 95, 30 105 C 20 105, 10 95, 12 85 Z" fill="#d32f2f" />
    <path d="M 88 85 C 75 75, 60 95, 70 105 C 80 105, 90 95, 88 85 Z" fill="#d32f2f" />
    <path d="M 16 88 C 22 82, 32 95, 26 100 Z" fill="#ffeb3b" />
    <path d="M 84 88 C 78 82, 68 95, 74 100 Z" fill="#ffeb3b" />
    
    {/* Nose & Mouth */}
    <path d="M 40 75 L 60 75 L 50 90 Z" fill="#d32f2f" />
    <path d="M 43 78 L 57 78 L 50 85 Z" fill="#111" />
    
    <path d="M 28 112 C 50 95, 72 112, 50 130 Z" fill="#111" />
    <path d="M 33 115 C 50 105, 67 115, 50 122 Z" fill="#fff" />
    <path d="M 38 117 C 50 110, 62 117, 50 120 Z" fill="#d32f2f" />
  </MaskBase>
);

export const YellowMask = (props: any) => (
  <MaskBase color="#fbc02d" {...props}>
    {/* Abstract Third Eye */}
    <circle cx="50" cy="25" r="8" fill="#111" />
    <circle cx="50" cy="25" r="4" fill="#fff" />
    <circle cx="50" cy="25" r="1.5" fill="#d32f2f" />
    
    {/* Cunning black and white curves */}
    <path d="M 5 50 C 25 35, 45 45, 45 60 C 45 80, 20 85, 5 65 Z" fill="#111" />
    <path d="M 95 50 C 75 35, 55 45, 55 60 C 55 80, 80 85, 95 65 Z" fill="#111" />
    
    <path d="M 12 52 C 28 42, 40 52, 40 60 C 40 70, 25 75, 12 62 Z" fill="#fff" />
    <path d="M 88 52 C 72 42, 60 52, 60 60 C 60 70, 75 75, 88 62 Z" fill="#fff" />
    <path d="M 18 55 C 28 50, 35 55, 35 60 C 35 65, 25 68, 18 60 Z" fill="#111" />
    <path d="M 82 55 C 72 50, 65 55, 65 60 C 65 65, 75 68, 82 60 Z" fill="#111" />
    
    {/* Eyebrows thick black pointing down */}
    <path d="M 2 28 C 30 15, 40 40, 35 45 C 25 30, 8 40, 2 28 Z" fill="#111" />
    <path d="M 98 28 C 70 15, 60 40, 65 45 C 75 30, 92 40, 98 28 Z" fill="#111" />
    <path d="M 6 32 C 25 22, 32 40, 30 42 C 20 32, 10 40, 6 32 Z" fill="#fff" />
    <path d="M 94 32 C 75 22, 68 40, 70 42 C 80 32, 90 40, 94 32 Z" fill="#fff" />
    
    {/* Nose swirls */}
    <path d="M 35 85 C 45 70, 55 70, 65 85 C 55 95, 45 95, 35 85 Z" fill="#111" />
    <path d="M 40 85 C 48 76, 52 76, 60 85 C 52 90, 48 90, 40 85 Z" fill="#fff" />
    
    {/* Small red mouth */}
    <path d="M 40 110 C 50 100, 60 110, 50 120 Z" fill="#d32f2f" />
    <path d="M 43 112 C 50 105, 57 112, 50 116 Z" fill="#111" />
    <path d="M 46 114 C 50 110, 54 114, 50 115 Z" fill="#fff" />
  </MaskBase>
);

export const masks = [
  { id: 'red', component: RedMask, name: '忠义红脸', meaning: 'Loyalty & Courage' },
  { id: 'black', component: BlackMask, name: '刚正黑脸', meaning: 'Justice & Valour' },
  { id: 'blue', component: BlueMask, name: '威武蓝脸', meaning: 'Fierceness & Strength' },
  { id: 'yellow', component: YellowMask, name: '谋略黄脸', meaning: 'Ambition & Wisdom' },
];
