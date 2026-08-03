import { useState } from 'react';
import { motion } from 'motion/react';
import { skillCategories } from '../data';
import { Server, Code, Database, Layers, BarChart3, Cpu } from 'lucide-react';

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);

  // Map category names to icons
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'backend':
        return <Server className="w-5 h-5 text-cyan-400" />;
      case 'frontend':
        return <Code className="w-5 h-5 text-blue-400" />;
      case 'database':
        return <Database className="w-5 h-5 text-cyan-400" />;
      case 'devops':
        return <Layers className="w-5 h-5 text-blue-400" />;
      case 'analytics':
        return <BarChart3 className="w-5 h-5 text-cyan-400" />;
      case 'artificial intelligence':
        return <Cpu className="w-5 h-5 text-blue-400" />;
      default:
        return <Server className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 sm:py-28 bg-radial from-[#030303] via-[#050814] to-[#030303] relative overflow-hidden">
      {/* Background radial overlays */}
      <div className="absolute top-[20%] left-0 w-[400px] h-[400px] bg-blue-950/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[20%] right-0 w-[400px] h-[400px] bg-cyan-950/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16 sm:mb-20">
          <h2 className="text-xs font-mono tracking-[0.2em] text-cyan-400 uppercase">02 / Mastery</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Technical Skills
          </h3>
          <p className="text-gray-400 text-sm max-w-xl mx-auto font-sans">
            A comprehensive overview of my technological capability and architectural focus. Hover or tap each category.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onMouseEnter={() => setHoveredCategory(idx)}
              onMouseLeave={() => setHoveredCategory(null)}
              className={`p-6 rounded-2xl bg-slate-950/50 border transition-all duration-500 backdrop-blur-sm flex flex-col justify-between ${
                hoveredCategory === idx
                  ? 'border-cyan-500/30 shadow-[0_4px_30px_rgba(6,182,212,0.08)] bg-slate-900/40 translate-y-[-4px]'
                  : 'border-white/5 shadow-none'
              }`}
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`p-2.5 rounded-xl border transition-all duration-300 ${
                    hoveredCategory === idx
                      ? 'border-cyan-400/40 bg-cyan-500/10'
                      : 'border-white/5 bg-white/2'
                  }`}>
                    {getCategoryIcon(cat.category)}
                  </div>
                  <h4 className="font-sans font-bold text-lg text-white tracking-tight">
                    {cat.category}
                  </h4>
                </div>

                {/* Individual Skill Progress Indicators */}
                <div className="space-y-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                        <span className="text-cyan-400">{skill.level}%</span>
                      </div>
                      
                      {/* Skill Bar Track */}
                      <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: 'easeOut', delay: sIdx * 0.05 }}
                          className={`h-full rounded-full bg-gradient-to-r ${
                            idx % 2 === 0
                              ? 'from-cyan-500 to-blue-500'
                              : 'from-blue-500 to-indigo-500'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative Tag */}
              <div className="pt-6 mt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500 select-none">
                <span>VERIFIED SKILL NODE</span>
                <span className="text-cyan-400/40">SYS_LVL_{idx + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
