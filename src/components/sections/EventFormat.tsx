import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Check, MicOff, Users, Lock, ArrowRight, Calendar, Clock, Video } from 'lucide-react';
import { FadeIn } from '../animations/FadeIn';
import { StaggerContainer } from '../animations/StaggerContainer';
import { motion } from 'framer-motion';

const EventFormat: React.FC = () => {
  const cards = [
    { 
      icon: <Users className="w-8 h-8 text-gold-400" />,
      title: "Diskusi strategis", 
      desc: "Bukan kelas massal. Forum diskusi untuk owner serius." 
    },
    { 
      icon: <Lock className="w-8 h-8 text-gold-400" />,
      title: "Limited seats", 
      desc: "Jumlah peserta dibatasi untuk menjamin kualitas interaksi." 
    },
    { 
      icon: <MicOff className="w-8 h-8 text-gold-400" />,
      title: "No recording", 
      desc: "Apa yang dibicarakan di ruangan ini, tetap di ruangan ini." 
    },
    { 
      icon: <Check className="w-8 h-8 text-gold-400" />,
      title: "Curated Audience", 
      desc: "Hanya owner bisnis level atas yang relevan & terpilih." 
    }
  ];

  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden md:min-h-screen md:flex md:flex-col md:justify-center">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-gold-900/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-zinc-800/20 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="text-center mb-12">
          <FadeIn direction="up">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Format Event
            </h2>
          </FadeIn>
        </div>

        {/* Event Details Banner */}
        <FadeIn direction="up" delay={0.1}>
          <div className="max-w-4xl mx-auto mb-16">
            <div className="bg-gradient-to-r from-gold-600/20 to-gold-900/10 border border-gold-500/30 rounded-2xl p-8 md:p-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="flex flex-col items-center">
                  <Video className="w-8 h-8 text-gold-400 mb-3" />
                  <p className="text-gold-200 font-medium text-lg">Online via Zoom</p>
                </div>
                <div className="flex flex-col items-center">
                  <Calendar className="w-8 h-8 text-gold-400 mb-3" />
                  <p className="text-gold-200 font-medium text-lg">Kamis, 12 Maret 2026</p>
                </div>
                <div className="flex flex-col items-center">
                  <Clock className="w-8 h-8 text-gold-400 mb-3" />
                  <p className="text-gold-200 font-medium text-lg">08.00 – 12.00 WIB</p>
                </div>
              </div>
              <div className="text-center mt-6 pt-6 border-t border-gold-500/20">
                <p className="text-white font-bold text-xl">FREE – By Invitation Only</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="max-w-7xl mx-auto">
          {/* Cards Grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
             {cards.map((item, idx) => (
               <motion.div key={idx} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                 <Card className="h-full bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-sm p-8 hover:bg-zinc-900/60 hover:border-gold-500/30 transition-all duration-300 group flex flex-col items-start text-left">
                   <div className="bg-zinc-800/50 p-3 rounded-xl mb-6 group-hover:bg-gold-500/10 transition-colors">
                     {item.icon}
                   </div>
                   <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-200 transition-colors">
                     {item.title}
                   </h3>
                   <p className="text-zinc-400 text-sm leading-relaxed">
                     {item.desc}
                   </p>
                 </Card>
               </motion.div>
             ))}
          </StaggerContainer>

          {/* Process Section - Revised for cleaner look */}
          <FadeIn direction="up" delay={0.4}>
             <div className="relative rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900/30 backdrop-blur-md">
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/80 to-transparent z-0" />
                
                <div className="grid grid-cols-1 md:grid-cols-5 gap-0 relative z-10">
                  <div className="col-span-2 p-10 md:p-12 flex flex-col justify-center border-r border-zinc-800/50">
                    <h3 className="text-3xl font-bold text-white mb-4">Proses Undangan</h3>
                    <p className="text-zinc-400 mb-8">
                      Kami menjaga kualitas forum dengan proses seleksi yang ketat namun transparan.
                    </p>
                    <Button 
                      variant="outline" 
                      className="w-fit border-gold-600 text-gold-400 hover:bg-gold-600 hover:text-white"
                      onClick={() => window.open('https://szfunnel.zenova.id/api/wa/52c7314c-e9b8-406e-aa5a-690d5e83afbb/mar', '_blank')}
                    >
                      Apply Now <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="col-span-3 p-10 md:p-12 grid grid-cols-1 gap-8">
                     {[
                       { step: "01", text: "Mengisi Owner Profile", sub: "Lengkapi data singkat tentang stage bisnis Anda saat ini." },
                       { step: "02", text: "Internal Assessment", sub: "Tim kami akan memvalidasi kecocokan dengan kriteria member." },
                       { step: "03", text: "Undangan Dikirim", sub: "Jika sesuai, Anda akan menerima link RSVP eksklusif. Tidak semua pendaftar akan diundang." }
                     ].map((s, i) => (
                       <div key={i} className="flex items-start">
                         <span className="text-4xl font-bold text-zinc-700 mr-6 leading-none select-none">{s.step}</span>
                         <div>
                           <h4 className="text-lg font-bold text-white mb-1">{s.text}</h4>
                           <p className="text-zinc-500 text-sm">{s.sub}</p>
                         </div>
                       </div>
                     ))}
                  </div>
                </div>
             </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

export { EventFormat };
