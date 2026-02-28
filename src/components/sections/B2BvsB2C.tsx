import React from 'react';
import { Card } from '../ui/Card';
import { CheckCircle2, XCircle } from 'lucide-react';
import { FadeIn } from '../animations/FadeIn';
import { StaggerContainer } from '../animations/StaggerContainer';
import { motion } from 'framer-motion';

const B2BvsB2C: React.FC = () => {
  return (
    <section className="py-24 bg-black relative md:min-h-screen md:flex md:flex-col md:justify-center">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn direction="up">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
              Siapa yang Paling Cocok Hadir?
            </h2>
            <p className="text-xl text-gold-500 font-medium">
              Webinar ini khusus untuk Anda jika:
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {/* Suitable — Green */}
          <FadeIn direction="left" delay={0.2} className="h-full">
            <Card className="p-8 border-green-500/20 bg-green-900/10 hover:border-green-500/40 relative group h-full">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-600 to-green-400" />

              <h3 className="text-xl font-bold text-green-400 mb-8 flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7" />
                Event ini untuk Anda jika:
              </h3>

              <StaggerContainer className="space-y-5">
                {[
                  "Sudah punya 2+ cabang dan ingin scale lebih agresif",
                  "Sudah punya banyak cabang tapi mulai sulit dikontrol",
                  "Sedang menyiapkan ekspansi regional / nasional",
                  "Ingin bisnis multi-branch tetap konsisten & profitable",
                  "Tidak ingin owner jadi pengawas keliling"
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                    className="flex items-start text-gray-200 text-lg list-none"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-1" />
                    {item}
                  </motion.li>
                ))}
              </StaggerContainer>
            </Card>
          </FadeIn>

          {/* Not suitable — Red */}
          <FadeIn direction="right" delay={0.4} className="h-full">
            <Card className="p-8 border-red-500/20 bg-red-900/10 hover:border-red-500/40 relative group h-full">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-red-400" />

              <h3 className="text-xl font-bold text-red-400 mb-8 flex items-center gap-3">
                <XCircle className="w-7 h-7" />
                Event ini bukan untuk:
              </h3>

              <StaggerContainer className="space-y-5">
                {[
                  "Pebisnis single outlet",
                  "Yang masih trial & error",
                  "Yang belum siap membangun struktur serius"
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
                    className="flex items-start text-gray-200 text-lg list-none"
                  >
                    <div className="w-5 h-5 rounded-full border-2 border-red-500/50 mr-3 flex-shrink-0 mt-1" />
                    {item}
                  </motion.li>
                ))}
              </StaggerContainer>

              <p className="mt-12 text-center text-sm text-gray-500 italic border-t border-red-500/20 pt-6">
                *Kami sangat selektif demi menjaga kualitas diskusi
              </p>
            </Card>
          </FadeIn>
        </div>

        {/* Bottom Quote */}
        <FadeIn direction="up" delay={0.5}>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gold-500/10 border border-gold-500/20 rounded-xl p-6 text-center">
              <p className="text-gold-200 text-lg font-medium italic">
                "Event ini bukan tentang buka cabang lebih cepat. <br className="hidden md:block" />
                Ini tentang bagaimana bisnis Anda tetap{' '}
                <span className="font-bold text-gold-400">terkendali, konsisten, dan scalable</span>{' '}
                saat cabang bertambah tanpa bergantung pada kehadiran Anda setiap hari."
              </p>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export { B2BvsB2C };
