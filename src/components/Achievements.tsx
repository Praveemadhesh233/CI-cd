import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { achievements } from '../data';
import { Sparkles, Trophy, Lightbulb, Users } from 'lucide-react';

export default function Achievements() {
  const getAchievementIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Trophy className="w-5 h-5 text-cyan-400" />;
      case 1:
        return <Sparkles className="w-5 h-5 text-purple-400" />;
      case 2:
        return <Lightbulb className="w-5 h-5 text-blue-400" />;
      default:
        return <Users className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section className="py-16 bg-radial from-[#030303] via-[#050919] to-[#030303] relative border-b border-white/5">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((ach, index) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-slate-950/40 border border-white/5 hover:border-cyan-500/20 transition-all duration-300 relative overflow-hidden group text-center sm:text-left flex flex-col justify-between"
            >
              {/* Highlight bar */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="space-y-4">
                {/* Metric with icon */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h4 className="text-4xl sm:text-5xl font-bold tracking-tight text-white font-mono bg-clip-text bg-gradient-to-r from-white to-gray-300">
                    {ach.metric}
                  </h4>
                  <div className="w-10 h-10 rounded-xl bg-blue-950/30 border border-cyan-500/20 flex items-center justify-center mx-auto sm:mx-0 group-hover:border-cyan-400/50 transition-colors">
                    {getAchievementIcon(index)}
                  </div>
                </div>

                {/* Description info */}
                <div className="space-y-1 text-left">
                  <h5 className="font-sans font-bold text-base text-gray-200">
                    {ach.title}
                  </h5>
                  <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>

              {/* Decorative terminal log line */}
              <div className="pt-4 mt-4 border-t border-white/5 text-[9px] font-mono text-gray-600 select-none text-left">
                <span>METRIC_NODE_{index + 1}_STATE: CONFIRMED</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
