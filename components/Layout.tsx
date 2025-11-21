
import React from 'react';
import { DetectiveImage } from './icons/DetectiveImage';

interface LayoutProps {
  children: React.ReactNode;
  footerContent?: React.ReactNode;
  title?: string;
  icon?: React.ReactNode;
  backgroundIllustration?: React.ReactNode;
  layoutStyle?: 'normal' | 'speech' | 'bright';
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  footerContent, 
  title, 
  icon, 
  backgroundIllustration, 
  layoutStyle = 'normal' 
}) => {
  // --- Theme Styles ---
  const isBright = layoutStyle === 'bright';
  const isSpeech = layoutStyle === 'speech';

  // Background classes
  const bgClass = isBright 
    ? "bg-orange-50 text-gray-800 selection:bg-orange-200 selection:text-gray-900"
    : "bg-slate-900 text-gray-100 selection:bg-indigo-500 selection:text-white";

  // Card background classes
  const cardClass = isBright
    ? "bg-white/90 ring-orange-200/50 shadow-xl border-orange-200"
    : "bg-slate-900/85 ring-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.5)] border-indigo-500/20";
  
  // Text color overrides for bright mode
  const titleGradientClass = isBright
    ? "from-orange-600 via-orange-500 to-orange-600 border-orange-200"
    : "from-indigo-200 via-white to-indigo-200 border-white/10";
    
  const textColorClass = isBright ? "text-gray-700" : "text-indigo-50/95";

  return (
    <div className={`relative flex flex-col min-h-screen overflow-hidden font-serif transition-colors duration-1000 ${bgClass}`}>
      
      {/* Global Background Layers */}
      {!isBright ? (
        // Dark Mode Background
        <>
           <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-slate-950 to-black z-0 pointer-events-none" />
           <div className="fixed top-0 left-0 w-full h-32 bg-gradient-to-b from-indigo-500/10 to-transparent z-0 pointer-events-none" />
           <div className="fixed bottom-0 left-0 w-full h-64 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent z-10 pointer-events-none" />
        </>
      ) : (
        // Bright Mode Background
        <>
           <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-100/50 via-white to-orange-50 z-0 pointer-events-none" />
           <div className="fixed top-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-30 z-0 pointer-events-none mix-blend-multiply" />
        </>
      )}

      {/* --- ANIME DETECTIVE CHARACTER --- */}
      <div className="fixed bottom-4 right-2 sm:bottom-8 sm:right-8 w-24 sm:w-32 z-50 opacity-100 filter drop-shadow-2xl transition-all duration-500 ease-out pointer-events-none">
        <DetectiveImage className="w-full h-auto" />
      </div>

      {/* Optional Passed Illustration */}
      {backgroundIllustration && (
        <div className="fixed inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none blur-sm">
           {backgroundIllustration}
        </div>
      )}

      <main className={`relative flex-grow flex flex-col justify-center items-center text-center p-4 pb-32 z-20 ${isSpeech ? 'items-end sm:items-center sm:pr-32' : ''}`}>
        
        {/* Main Card Container */}
        <div className={`w-full max-w-md mx-auto relative group perspective-1000 transition-all duration-500 ${isSpeech ? 'mr-4 sm:mr-auto' : ''}`}>
          
          {/* Card Content */}
          <div className={`relative p-6 sm:p-10 backdrop-blur-md rounded-2xl ring-1 border transition-colors duration-500 ${cardClass} ${isSpeech ? 'rounded-br-none mb-4' : ''}`}>
            
            {/* Speech Bubble Tail */}
            {isSpeech && (
                <div className={`absolute -bottom-4 right-0 w-0 h-0 
                    border-l-[20px] border-l-transparent
                    border-t-[20px] ${isBright ? 'border-t-white/90' : 'border-t-slate-900/90'}
                    filter drop-shadow-sm`}>
                </div>
            )}

            {/* Decorative Header Line */}
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent rounded-b-full opacity-80 ${isBright ? 'via-orange-400' : 'via-indigo-500'}`} />

            {icon && (
              <div className="mb-6 flex justify-center">
                <div className={`p-4 rounded-full ring-1 shadow-lg ${isBright ? 'bg-white ring-orange-200 text-orange-500 shadow-orange-100' : 'bg-slate-800/90 ring-indigo-400/40 shadow-[0_0_15px_rgba(99,102,241,0.3)] text-indigo-300'}`}>
                   <div className="w-10 h-10">{icon}</div>
                </div>
              </div>
            )}
            
            {title && (
              <h1 className={`text-xl sm:text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r tracking-widest drop-shadow-sm font-serif border-b pb-4 ${titleGradientClass}`}>
                {title}
              </h1>
            )}
            
            <div className={`leading-loose tracking-wide font-medium text-base sm:text-lg text-left sm:text-center drop-shadow-sm ${textColorClass}`}>
              {children}
            </div>
          </div>
        </div>
      </main>

      {footerContent && (
        <footer className={`fixed bottom-0 left-0 right-0 p-4 z-30 pt-4 ${isBright ? 'bg-gradient-to-t from-white via-white/90 to-transparent' : 'bg-gradient-to-t from-slate-950 via-slate-900/95 to-transparent'}`}>
          <div className="max-w-md mx-auto">
            {footerContent}
          </div>
        </footer>
      )}
    </div>
  );
};

export default Layout;
