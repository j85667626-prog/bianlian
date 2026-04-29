import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Camera, RotateCcw, Download, ArrowRight } from 'lucide-react';
import { masks } from './Masks';

// AR Camera Feature component
import ARContainer from './ARContainer';

const pages = [
  { id: 1, type: 'cover' },
  { id: 2, type: 'intro' },
  { id: 3, type: 'history' },
  { id: 4, type: 'techniques' },
  { id: 5, type: 'mask_red', maskId: 'red' },
  { id: 6, type: 'mask_black', maskId: 'black' },
  { id: 7, type: 'mask_blue', maskId: 'blue' },
  { id: 8, type: 'ar_intro' },
  { id: 9, type: 'ar_camera' },
  { id: 10, type: 'outro' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for down, -1 for up
  const swipeThreshold = 50;
  
  const handleDragEnd = (e: any, { offset, velocity }: any) => {
    const swipe = offset.y;
    if (swipe < -swipeThreshold && currentPage < pages.length - 1) {
      setDirection(1);
      setCurrentPage((prev) => prev + 1);
    } else if (swipe > swipeThreshold && currentPage > 0) {
      setDirection(-1);
      setCurrentPage((prev) => prev - 1);
    }
  };

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setDirection(1);
      setCurrentPage((prev) => prev + 1);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      y: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95
    }),
    center: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        y: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 }
      }
    },
    exit: (direction: number) => ({
      y: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
      transition: {
        y: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 }
      }
    })
  };

  const renderPage = (index: number) => {
    const page = pages[index];
    
    // Background images based on real wikimedia URLs we found
    const coverImage = "https://upload.wikimedia.org/wikipedia/commons/e/e0/Bianlian.JPG";
    const historyImage = "https://upload.wikimedia.org/wikipedia/commons/7/7c/Sichuan_Opera_in_Chengdu.jpg";

    switch(page.type) {
      case 'cover':
        return (
          <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#fdfcf7] text-[#3d3d33] px-6 font-serif overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img src={coverImage} alt="Bian Lian" className="w-full h-full object-cover mix-blend-multiply opacity-20 grayscale" crossOrigin="anonymous" />
              <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
            </div>
            
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="z-10 text-center"
            >
              <h1 className="text-5xl font-bold tracking-tight mb-2 font-serif text-[#8c2a2a]">蜀韵变脸</h1>
              <p className="text-xs uppercase tracking-[.2em] font-sans text-[#8e8e7c] mt-4 mb-2">Intangible Cultural Heritage</p>
              <p className="text-xl tracking-widest text-[#6b6b5d] font-serif mb-8 italic">Heritage in Motion</p>
              
              <div className="mt-8 mb-12 h-px w-24 bg-[#e5e2d9] mx-auto"></div>
              <p className="text-sm font-sans leading-loose max-w-[280px] mx-auto text-[#6b6b5d]">
                千变万化由心生<br/>
                一瞬之间越百年
              </p>
            </motion.div>
          </div>
        );
      case 'intro':
        return (
          <div className="relative w-full h-full flex flex-col justify-center px-10 text-[#3d3d33] bg-[#fdfcf7] font-serif overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
            
            <div className="absolute top-12 left-10 text-[120px] font-serif italic text-[#8c2a2a] opacity-5 pointer-events-none leading-none">Origins</div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-12 h-px bg-[#8c2a2a] mb-6"></div>
              <h3 className="text-[10px] uppercase tracking-[.3em] font-sans text-[#8e8e7c] mb-2">Chapter 01</h3>
              <h2 className="text-4xl font-bold text-[#3d3d33] mb-8 tracking-tight">何为变脸 <span className="font-sans text-[#8c2a2a] text-2xl font-normal ml-2">?</span></h2>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="text-xl leading-relaxed mb-10 text-[#8c2a2a] font-serif pr-4"
            >
              变脸是川剧表演艺术中塑造人物的一种特技，是揭示剧中人物内心思想感情的一种浪漫主义手法。
            </motion.p>
            
            <motion.div 
               initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
               className="bg-[#f7f5ef] p-6 rounded-none border-l-2 border-[#8c2a2a] shadow-sm relative z-10"
            >
               <p className="text-[#6b6b5d] text-sm font-sans leading-loose">
                 <strong className="text-[#3d3d33] font-bold">相传</strong>，“变脸”是古代人类面对野兽猛禽时，为了生存把自己脸部勾画出不同形态，以吓唬入侵的野兽。后来逐渐演变成一种叹为观止的戏曲绝活。
               </p>
            </motion.div>
          </div>
        );
      case 'history':
        return (
          <div className="relative w-full h-full flex flex-col justify-end pb-24 px-10 text-[#3d3d33] bg-[#fdfcf7] font-serif overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
            
            <div className="absolute inset-0 z-0 flex justify-center items-center pointer-events-none">
              <div className="w-[80vw] h-[80vw] border-[1px] border-[#8c2a2a]/10 rounded-full absolute -top-[40vw]"></div>
              <div className="w-[120vw] h-[120vw] border-[1px] border-[#8c2a2a]/5 rounded-full absolute -top-[60vw]"></div>
            </div>
            
            <div className="z-10 bg-white/90 backdrop-blur-md p-8 rounded-2xl border border-[#e5e2d9] shadow-sm mb-4">
              <h3 className="text-[10px] uppercase tracking-[.3em] font-sans text-[#8e8e7c] mb-2">Chapter 02</h3>
              <h2 className="text-3xl font-bold text-[#3d3d33] mb-8 tracking-tight">百年传承 <span className="font-serif italic text-xl text-[#8c2a2a] ml-2">Legacy</span></h2>
              
              <div className="space-y-8 relative">
                <div className="absolute left-[7px] top-2 bottom-0 w-px bg-[#e5e2d9] -z-10"></div>
                
                <div className="relative pl-8">
                  <div className="absolute w-4 h-4 bg-[#fdfcf7] border-[3px] border-[#8e8e7c] rounded-full left-0 top-1"></div>
                  <h4 className="text-xs font-sans tracking-widest text-[#8e8e7c] mb-1">清代乾隆、嘉庆</h4>
                  <p className="text-[#3d3d33] text-base font-serif leading-relaxed">川剧雏形形成<br/><span className="text-[#6b6b5d] text-sm font-sans mt-1 block">变脸初步融入舞台</span></p>
                </div>
                
                <div className="relative pl-8">
                  <div className="absolute w-4 h-4 bg-[#fdfcf7] border-[3px] border-[#8e8e7c] rounded-full left-0 top-1"></div>
                  <h4 className="text-xs font-sans tracking-widest text-[#8e8e7c] mb-1">二十世纪初</h4>
                  <p className="text-[#3d3d33] text-base font-serif leading-relaxed">发展为独立特技<br/><span className="text-[#6b6b5d] text-sm font-sans mt-1 block">脸谱精致，机关绝妙</span></p>
                </div>
                
                <div className="relative pl-8">
                  <div className="absolute w-4 h-4 bg-[#8c2a2a] rounded-full left-0 top-1 shadow-[0_0_10px_rgba(140,42,42,0.4)]"></div>
                  <h4 className="text-xs font-sans tracking-widest text-[#8c2a2a] mb-1 uppercase font-bold">现代国家机密</h4>
                  <p className="text-[#3d3d33] text-base font-serif leading-relaxed font-bold">核心技术受严格保护<br/><span className="text-[#6b6b5d] text-sm font-sans font-normal mt-1 block">被列为国家戏剧机密</span></p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'techniques':
        return (
          <div className="relative w-full h-full flex flex-col justify-center px-8 text-[#3d3d33] bg-[#fdfcf7] font-serif overflow-hidden">
             <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
             
             <div className="absolute -right-10 top-20 text-[160px] font-serif italic text-[#8c2a2a] opacity-5 pointer-events-none leading-none rotate-90 origin-left">Skills</div>
             
             <div className="w-12 h-px bg-[#8c2a2a] mb-6"></div>
             <h3 className="text-[10px] uppercase tracking-[.3em] font-sans text-[#8e8e7c] mb-2">Chapter 03</h3>
             <h2 className="text-4xl font-bold text-[#3d3d33] mb-10 tracking-tight">三大绝技</h2>
             
             <div className="grid gap-4">
               <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white p-6 rounded-none border-t border-[#e5e2d9] shadow-sm relative group overflow-hidden">
                  <div className="absolute -right-4 -bottom-6 text-[#f7f5ef] font-serif text-[80px] font-bold italic z-0 transition-transform group-hover:scale-110">抹</div>
                  <h3 className="text-xl font-bold text-[#8c2a2a] mb-2 tracking-widest relative z-10 flex items-center gap-4">01 <span className="text-[#3d3d33]">抹脸</span></h3>
                  <p className="text-[#6b6b5d] text-sm font-sans leading-relaxed relative z-10 ml-9">将油彩涂在特定区域，表演时迅速抹开改变容貌。</p>
               </motion.div>
               <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="bg-white p-6 rounded-none border-t border-[#e5e2d9] shadow-sm relative group overflow-hidden">
                  <div className="absolute -right-4 -bottom-6 text-[#f7f5ef] font-serif text-[80px] font-bold italic z-0 transition-transform group-hover:scale-110">吹</div>
                  <h3 className="text-xl font-bold text-[#8c2a2a] mb-2 tracking-widest relative z-10 flex items-center gap-4">02 <span className="text-[#3d3d33]">吹脸</span></h3>
                  <p className="text-[#6b6b5d] text-sm font-sans leading-relaxed relative z-10 ml-9">放置装有粉末的盒子，伏地一吹粉末扑面瞬间变色。</p>
               </motion.div>
               <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="bg-[#8c2a2a] p-6 rounded-none shadow-md relative group overflow-hidden text-white mt-2">
                  <div className="absolute -right-2 -bottom-4 text-black/10 font-serif text-[80px] font-bold italic z-0 transition-transform group-hover:scale-110">扯</div>
                  <h3 className="text-xl font-bold text-[#fdfcf7] mb-2 tracking-widest relative z-10 flex items-center gap-4">03 <span className="text-white">扯脸</span></h3>
                  <p className="text-[#e5e2d9] text-sm font-sans leading-relaxed relative z-10 ml-9">最为复杂惊艳。隐藏的丝线将层层脸谱依次扯下，肉眼难辨。</p>
               </motion.div>
             </div>
          </div>
        );
      case 'mask_red':
      case 'mask_black':
      case 'mask_blue':
        const maskDef = masks.find(m => m.id === page.maskId)!;
        const MaskComponent = maskDef.component;
        return (
          <div className="relative w-full h-full flex flex-col justify-center px-10 text-[#3d3d33] bg-[#fdfcf7] font-serif overflow-hidden">
             <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
             
             <div className="absolute top-12 right-10 text-right">
                <span className="text-[10px] font-sans tracking-[.2em] uppercase text-[#8e8e7c]">Archive Index</span><br/>
                <span className="text-2xl font-serif text-[#8c2a2a] italic">No. 0{page.id - 4}</span>
             </div>

             <motion.div 
               initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}
               className="w-full aspect-[3/4] max-h-[50vh] mx-auto mb-10 z-10 bg-white p-4 border border-[#e5e2d9] shadow-sm relative flex flex-col"
             >
                <div className="w-full flex-1 border border-dashed border-[#e5e2d9] flex justify-center items-center overflow-hidden relative bg-[#fdfcf7]">
                   <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
                     <div className="w-full h-px bg-[#e5e2d9] absolute top-1/2 -translate-y-1/2"></div>
                     <div className="h-full w-px bg-[#e5e2d9] absolute left-1/2 -translate-x-1/2"></div>
                   </div>
                   <MaskComponent className="w-[70%] h-[70%] z-10 drop-shadow-xl transform origin-bottom hover:scale-105 transition-transform duration-500" preserveAspectRatio="xMidYMid meet" />
                </div>
                <div className="mt-4 flex justify-between items-end font-sans">
                   <div className="text-[10px] tracking-widest uppercase text-[#8e8e7c]">Scan / Extracted</div>
                   <div className="w-5 h-5 border border-[#8c2a2a] rounded-full flex items-center justify-center">
                     <div className="w-1.5 h-1.5 bg-[#8c2a2a] rounded-full"></div>
                   </div>
                </div>
             </motion.div>
             
             <div className="z-10 flex flex-col items-center text-center">
                 <h2 className="text-3xl font-bold mb-3 font-serif tracking-widest text-[#3d3d33]">{maskDef.name}</h2>
                 <p className="text-xs tracking-[.2em] font-sans text-[#8e8e7c] mb-6 uppercase border-b border-[#e5e2d9] pb-4">{maskDef.meaning}</p>
                 <p className="text-sm font-serif italic text-[#6b6b5d] max-w-[260px]">A representation of character and emotional state.</p>
             </div>
          </div>
        );
      case 'ar_intro':
        return (
          <div className="relative w-full h-full flex flex-col items-center justify-center px-8 text-[#3d3d33] text-center bg-[#fdfcf7] font-serif overflow-hidden">
             <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
             
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] border border-[#8c2a2a]/10 rounded-full"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] border border-[#8c2a2a]/20 rounded-full animate-[spin_10s_linear_infinite] border-dashed"></div>
             
             <div className="bg-white p-8 rounded-full border border-[#e5e2d9] shadow-sm mb-10 z-10 relative">
               <div className="absolute -inset-2 border border-[#8c2a2a]/30 rounded-full animate-ping"></div>
               <Camera size={32} className="text-[#8c2a2a]" />
             </div>
             
             <h3 className="text-[10px] uppercase tracking-[.3em] font-sans text-[#8e8e7c] mb-4 z-10">Interactive Experience</h3>
             <h2 className="text-4xl font-bold mb-6 tracking-tight text-[#3d3d33] z-10">身临其境</h2>
             
             <div className="w-12 h-px bg-[#e5e2d9] mb-8 mx-auto z-10"></div>
             
             <p className="text-[#6b6b5d] font-sans text-sm leading-relaxed mb-12 max-w-[280px] z-10">
               开启前置摄像头，体验实时面部捕捉技术。<br/><br/>
               在下一页点击圆环按钮，感受川剧变脸绝活。
             </p>
             
             <button onClick={nextPage} className="z-10 group flex items-center justify-center gap-3 bg-white border border-[#e5e2d9] text-[#3d3d33] px-8 py-4 rounded-none font-sans text-xs uppercase tracking-widest hover:bg-[#f7f5ef] transition-colors shadow-sm relative overflow-hidden">
               <div className="absolute inset-x-0 bottom-0 h-0.5 bg-[#8c2a2a] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
               Start Camera <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
             </button>
          </div>
        );
      case 'ar_camera':
        return (
          <div className="relative w-full h-full bg-black">
            <ARContainer />
          </div>
        );
      case 'outro':
        return (
          <div className="relative w-full h-full flex flex-col items-center justify-center px-10 text-[#3d3d33] text-center bg-[#fdfcf7] font-serif overflow-hidden">
             <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
             
             <h2 className="text-4xl font-bold mb-6 font-serif text-[#3d3d33] tracking-tight">传承 <span className="font-sans text-[#8c2a2a] font-normal mx-1">/</span> 创新</h2>
             
             <p className="text-[#6b6b5d] font-sans text-sm leading-relaxed mb-10 max-w-[280px]">
               变脸不仅是一门技艺，更是中国戏曲文化的瑰宝。科技让传统在指尖重生。
             </p>
             
             <div className="w-full max-w-[280px] bg-white border border-[#e5e2d9] p-6 mb-12 relative shadow-sm">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-[2px] border-l-[2px] border-[#8c2a2a]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-[2px] border-r-[2px] border-[#8c2a2a]"></div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b-[2px] border-l-[2px] border-[#8c2a2a]"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b-[2px] border-r-[2px] border-[#8c2a2a]"></div>
                
                <p className="text-[10px] font-sans tracking-[.2em] uppercase text-[#8e8e7c] mb-6">Actions</p>
                
                <div className="flex flex-col gap-3">
                   <button className="flex items-center justify-between bg-[#8c2a2a] text-white px-6 py-3 font-sans text-xs uppercase tracking-widest hover:bg-black transition-colors shadow-sm">
                     <span>Share App</span>
                     <Download size={14} />
                   </button>
                   <button onClick={() => {
                     setCurrentPage(0);
                     setDirection(-1);
                   }} className="flex items-center justify-between bg-[#fdfcf7] border border-[#e5e2d9] text-[#3d3d33] px-6 py-3 font-sans text-xs uppercase tracking-widest hover:bg-[#f7f5ef] transition-colors">
                     <span>Restart Demo</span>
                     <RotateCcw size={14} />
                   </button>
                </div>
             </div>
             
             <p className="absolute bottom-10 left-0 right-0 text-center text-[9px] uppercase tracking-[.3em] font-sans text-[#b8b8ac]">
                Powered by Google AI Studio
             </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative w-screen h-screen bg-[#fdfcf7] text-[#3d3d33] overflow-hidden select-none">
      <AnimatePresence custom={direction} initial={false}>
        <motion.div
          key={currentPage}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={1}
          onDragEnd={handleDragEnd}
          className="absolute inset-0 w-full h-full"
        >
          {renderPage(currentPage)}
        </motion.div>
      </AnimatePresence>

      {/* Persistent global UI elements */}
      {currentPage !== 8 && currentPage < 9 && (
        <motion.div 
          className="absolute bottom-8 left-0 right-0 flex justify-center pointer-events-none z-50 text-[#8e8e7c]"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={24} />
        </motion.div>
      )}

      {/* Pagination indicators */}
      {currentPage !== 8 && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-50">
          {pages.map((_, i) => (
            <div 
              key={i} 
              className={`w-1.5 rounded-full transition-all duration-300 ${i === currentPage ? 'h-6 bg-[#8c2a2a]' : 'h-1.5 bg-[#e5e2d9]'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
