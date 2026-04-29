import React from 'react';

// Common base for the real image mask
const RealMask = ({ src, className, style, ...props }: any) => (
  <img 
    src={src} 
    alt="Opera Mask"
    className={`${className} object-contain mix-blend-multiply`} 
    style={{ ...style }}
    crossOrigin="anonymous"
    {...props} 
  />
);

export const RedMask = (props: any) => (
  <RealMask src="https://upload.wikimedia.org/wikipedia/commons/2/23/Xiang-Yu-Opera-Mask.png" {...props} />
);

export const GeneralMask = (props: any) => (
  <RealMask src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Beijing_opera_mask.jpg" {...props} />
);

export const YellowMask = (props: any) => (
  <RealMask src="https://upload.wikimedia.org/wikipedia/commons/e/e9/Maschera_gialla_dell%27opera_cinese.jpg" {...props} />
);

export const BlueMask = (props: any) => (
  <RealMask src="https://upload.wikimedia.org/wikipedia/commons/7/78/Beijing_Opera_Face.jpg" {...props} />
);

export const masks = [
  { id: 'red', component: RedMask, name: '项羽脸 (Xiang Yu)', meaning: '悲剧英雄勇猛无双' },
  { id: 'general', component: GeneralMask, name: '经典脸 (Classic)', meaning: '传统戏曲经典造型' },
  { id: 'yellow', component: YellowMask, name: '黄脸 (Yellow)', meaning: '野心勃勃深藏不露' },
  { id: 'blue', component: BlueMask, name: '彩绘脸 (Painted)', meaning: '威武雄壮刚强勇猛' },
];
