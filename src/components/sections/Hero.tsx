import React from 'react';
import { Button } from '../ui/Button';
import { FadeIn } from '../animations/FadeIn';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full bg-black pt-16 pb-4 md:pt-0 md:pb-0 md:min-h-screen md:flex md:items-center md:justify-center overflow-hidden">
      
      {/* Main Hero Image */}
      <div className="relative w-full max-w-[1920px] mx-auto">
        <FadeIn duration={1.2}>
          <img 
            src="/LP - Alpha Leaders Poster Mar 2026.png" 
            alt="Alpha Leaders - Multi-Location Business Scaling Event March 2026"
            className="w-full h-auto object-contain md:object-cover"
          />
        </FadeIn>
        
        {/* Interactive Overlay Button */}
        {/* Mobile: Always visible | Desktop: Hover to reveal */}
        <div className="absolute inset-x-0 bottom-[5%] md:bottom-[15%] flex justify-center z-10 opacity-100 md:opacity-0 md:hover:opacity-100 transition-opacity duration-300">
           <Button 
             className="w-[200px] h-[50px] md:w-[300px] md:h-[60px] cursor-pointer"
             onClick={() => window.open('https://szfunnel.zenova.id/api/wa/52c7314c-e9b8-406e-aa5a-690d5e83afbb/mar', '_blank')} 
           >
             Apply Now
           </Button>
        </div>
      </div>

    </section>
  );
};

export { Hero };
