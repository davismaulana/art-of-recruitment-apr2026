import React from 'react';
import { Card } from '../ui/Card';
import { GitBranch, Users, TrendingUp, Globe } from 'lucide-react';
import { FadeIn } from '../animations/FadeIn';
import { StaggerContainer } from '../animations/StaggerContainer';
import { motion } from 'framer-motion';

const ShiftMindset: React.FC = () => {
  const questions = [
    {
      question: "Apakah bisnis Anda bisa direplikasi?",
      icon: GitBranch
    },
    {
      question: "Apakah standar bisa hidup tanpa Anda?",
      icon: Users
    },
    {
      question: "Apakah profit tetap sehat saat cabang bertambah?",
      icon: TrendingUp
    },
    {
      question: "Apakah culture tetap kuat walau lokasi berbeda?",
      icon: Globe
    }
  ];

  return (
    <section className="py-24 bg-zinc-900/50 md:min-h-screen md:flex md:flex-col md:justify-center">
      <div className="container mx-auto px-4 md:px-6 text-center">
        
        {/* Header */}
        <FadeIn direction="up">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gold-300 to-gold-600 bg-clip-text text-transparent">
              Scale
            </span>
            <span className="text-white mx-3">
              vs
            </span>
            <span className="text-red-400">
              Chaos
            </span>
          </h2>
          
          <div className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto space-y-4">
            <p className="font-semibold text-white">Multi-location bukan soal jumlah cabang.</p>
            <p className="text-gray-400">Ini soal apakah sistem Anda siap untuk tumbuh.</p>
          </div>
          
          <p className="text-lg text-gray-400 mb-16 max-w-2xl mx-auto">
            Jawab dengan jujur:
          </p>
        </FadeIn>

        {/* 4 Diagnostic Questions */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 max-w-6xl mx-auto">
          {questions.map((q, idx) => (
            <motion.div key={idx} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <Card className="p-8 border-gold-600/20 bg-black/40 hover:bg-black/60 group h-full">
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-900/10 text-gold-400 group-hover:scale-110 transition-transform duration-300">
                  <q.icon className="w-8 h-8" />
                </div>
                <p className="text-gray-300 font-medium leading-relaxed">{q.question}</p>
              </Card>
            </motion.div>
          ))}
        </StaggerContainer>

        {/* Bottom Statement */}
        <FadeIn direction="up" delay={0.3}>
          <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-xl md:text-2xl font-light text-zinc-400 leading-relaxed">
              Jika setiap cabang masih terasa seperti{' '}
              <span className="font-bold text-white">"bisnis kecil yang berdiri sendiri"</span>
              {' '}—
            </p>
            <p className="text-2xl md:text-3xl font-light text-zinc-300 leading-relaxed">
              maka Anda belum membangun sistem multi-location.{' '}
              <span className="font-bold text-red-400 border-b-2 border-red-500 pb-1">Anda hanya memperbanyak toko.</span>
            </p>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export { ShiftMindset };
