import React from 'react';
import { Card } from '../ui/Card';
import { AlertTriangle, TrendingDown } from 'lucide-react';
import { FadeIn } from '../animations/FadeIn';
import { StaggerContainer } from '../animations/StaggerContainer';
import { motion } from 'framer-motion';

const ProblemStatement: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-zinc-900 md:min-h-screen md:flex md:flex-col md:justify-center">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Headline */}
        <div className="text-center mb-16">
          <FadeIn direction="up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white block mb-2">Buka cabang itu mudah.</span>
              <span className="text-gray-400">Menjaga konsistensi 10–20 cabang? Itu cerita lain.</span>
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-lg text-gray-500 mt-6 max-w-2xl mx-auto">
              Banyak bisnis berhasil membuka cabang kedua.
              Sebagian berhasil sampai lima.
              Sedikit yang tetap sehat setelah sepuluh.
            </p>
          </FadeIn>
        </div>

        {/* Content Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 max-w-5xl mx-auto">
          {/* Left Card - Red Accent */}
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
            <Card className="border-l-4 border-l-red-500 bg-red-500/5 p-8 hover:bg-red-500/10 transition-colors duration-300 h-full">
              <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-500/20 text-red-500">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <p className="text-lg text-gray-200 leading-relaxed font-medium">
                "Ekspansi tanpa sistem hanya memperbesar masalah." <br className="my-2"/>
                Owner yang tadinya capek di{' '}
                <span className="text-red-400 font-bold">1 lokasi, sekarang capek di 5 lokasi.</span>
              </p>
            </Card>
          </motion.div>

          {/* Right Card - Yellow Accent */}
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
            <Card className="border-l-4 border-l-gold-500 bg-gold-500/5 p-8 hover:bg-gold-500/10 transition-colors duration-300 h-full">
              <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold-500/20 text-gold-500">
                <TrendingDown className="w-6 h-6" />
              </div>
              <p className="text-lg text-gray-200 leading-relaxed font-medium">
                "Banyak pemilik bisnis multi-cabang hidup di fase yang melelahkan —<br className="my-2"/>
                <span className="text-gold-400 font-bold">bisnis terlihat besar, tapi kontrolnya sebenarnya rapuh.</span>"
              </p>
            </Card>
          </motion.div>
        </StaggerContainer>

        {/* Bullet Points — owner pain points */}
        <StaggerContainer className="max-w-3xl mx-auto mb-16 space-y-4">
          {[
            "Standar pelayanan beda tiap cabang",
            "Omzet tidak stabil",
            "Manager cabang tidak solid",
            "Laporan bagus, tapi realita lapangan bocor",
            "Owner harus turun tangan kalau ada masalah besar",
            "Bisnis terlihat besar, tapi kontrolnya sebenarnya rapuh"
          ].map((point, index) => (
            <motion.div 
              key={index} 
              variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
              className="flex items-center gap-3 text-gray-300 text-lg p-3 rounded-lg hover:bg-white/5 transition-colors"
            >
              <AlertTriangle className="w-5 h-5 text-red-500/70 flex-shrink-0" />
              <span>{point}</span>
            </motion.div>
          ))}
        </StaggerContainer>

        {/* Bottom Banner */}
        <FadeIn direction="up" delay={0.4}>
          <div className="max-w-4xl mx-auto text-center relative">
              <div className="absolute inset-0 bg-gold-500/20 blur-3xl rounded-full opacity-20" />
              <div className="relative border border-gold-500/30 bg-black/40 backdrop-blur-md rounded-2xl p-8 md:p-12">
                  <p className="text-2xl md:text-3xl font-semibold text-white leading-normal italic">
                    "Ekspansi seharusnya membuat bisnis lebih kuat. <br />
                    Bukan membuat owner <span className="text-gold-500">semakin sibuk.</span>"
                  </p>
              </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export { ProblemStatement };
