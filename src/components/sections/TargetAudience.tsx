import React from 'react';
import { Card } from '../ui/Card';
import { CheckCircle2, XCircle } from 'lucide-react';
import { FadeIn } from '../animations/FadeIn';

const TargetAudience: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-900 overflow-hidden md:min-h-screen md:flex md:flex-col md:justify-center">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn direction="up">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
              Siapa yang Relevan Hadir
            </h2>
            <p className="text-xl text-gray-400">
              Bukan tentang seberapa besar bisnis Anda — tapi tentang fase Anda saat ini.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Suitable Audience - Green */}
          <FadeIn direction="left" delay={0.2} className="h-full">
            <Card className="p-8 border-green-500/20 bg-green-900/10 hover:border-green-500/40 relative group h-full">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-600 to-green-400" />
              
              <h3 className="text-2xl font-bold text-green-400 mb-8 flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8" />
                Anda cocok hadir jika:
              </h3>
              
              <ul className="space-y-6">
                {[
                  "Owner bisnis multi-cabang yang ingin sistem, bukan sekadar tambah lokasi",
                  "Sedang atau akan memasuki fase ekspansi regional / nasional",
                  "Merasa bisnis terlalu bergantung pada kehadiran owner di lapangan",
                  "Ingin kontrol tetap kuat meski tidak hadir langsung tiap hari",
                  "Peduli pada konsistensi standar dan profitabilitas lintas cabang"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start text-gray-200 text-lg">
                    <CheckCircle2 className="w-6 h-6 text-green-500 mr-4 flex-shrink-0 mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </FadeIn>

          {/* Unsuitable Audience - Red */}
          <FadeIn direction="right" delay={0.4} className="h-full">
            <Card className="p-8 border-red-500/20 bg-red-900/10 hover:border-red-500/40 relative group h-full">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-red-400" />
              
              <h3 className="text-2xl font-bold text-red-400 mb-8 flex items-center gap-3">
                <XCircle className="w-8 h-8" />
                Event ini bukan untuk:
              </h3>
              
              <ul className="space-y-6">
                {[
                  "Pebisnis single outlet",
                  "Yang masih dalam fase trial & error",
                  "Yang belum siap membangun struktur bisnis yang serius"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start text-gray-200 text-lg">
                    <div className="w-6 h-6 rounded-full border-2 border-red-500/50 mr-4 flex-shrink-0 mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <p className="mt-12 text-center text-sm text-gray-500 italic border-t border-red-500/20 pt-6">
                *Kami sangat selektif demi menjaga kualitas diskusi
              </p>
            </Card>
          </FadeIn>
        </div>

      </div>
    </section>
  );
};

export { TargetAudience };
