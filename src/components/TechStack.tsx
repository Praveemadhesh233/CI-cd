import { useState } from 'react';
import { motion } from 'motion/react';
import { techStackData } from '../data';
import { Terminal, Code2, Cpu, Database, Cloud, LineChart, Settings } from 'lucide-react';

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'languages', label: 'Languages' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Databases' },
    { id: 'devops', label: 'DevOps & Cloud' },
    { id: 'analytics', label: 'Data Analytics' },
    { id: 'tools', label: 'Tools' },
  ];

  const getCategoryIcon = (catId: string) => {
    switch (catId) {
      case 'languages':
        return <Terminal className="w-4 h-4" />;
      case 'frontend':
        return <Code2 className="w-4 h-4" />;
      case 'backend':
        return <Cpu className="w-4 h-4" />;
      case 'database':
        return <Database className="w-4 h-4" />;
      case 'devops':
        return <Cloud className="w-4 h-4" />;
      case 'analytics':
        return <LineChart className="w-4 h-4" />;
      case 'tools':
        return <Settings className="w-4 h-4" />;
      default:
        return <Terminal className="w-4 h-4" />;
    }
  };

  const getFilteredTech = () => {
    if (activeCategory === 'all') {
      return [
        ...techStackData.languages.map((t) => ({ name: t, cat: 'languages' })),
        ...techStackData.frontend.map((t) => ({ name: t, cat: 'frontend' })),
        ...techStackData.backend.map((t) => ({ name: t, cat: 'backend' })),
        ...techStackData.database.map((t) => ({ name: t, cat: 'database' })),
        ...techStackData.devops.map((t) => ({ name: t, cat: 'devops' })),
        ...techStackData.analytics.map((t) => ({ name: t, cat: 'analytics' })),
        ...techStackData.tools.map((t) => ({ name: t, cat: 'tools' })),
      ];
    }
    const key = activeCategory as keyof typeof techStackData;
    return techStackData[key].map((t) => ({ name: t, cat: activeCategory }));
  };

  const filteredTech = getFilteredTech();

  return (
    <section id="tech-stack" className="py-16 sm:py-24 bg-[#030303] border-t border-b border-white/5 relative">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[140px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2 text-left">
            <h2 className="text-xs font-mono tracking-[0.2em] text-cyan-400 uppercase">03 / Tooling</h2>
            <h3 className="text-3xl font-bold tracking-tight text-white font-sans">
              Tech Stack
            </h3>
            <div className="w-10 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
          </div>

          {/* Scrolling filter bar */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-medium border whitespace-nowrap cursor-pointer transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                    : 'bg-white/2 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                }`}
              >
                {cat.id !== 'all' && getCategoryIcon(cat.id)}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredTech.map((tech, idx) => (
            <motion.div
              layout
              key={`${tech.name}-${idx}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="p-4 rounded-xl bg-slate-950/40 border border-white/5 hover:border-cyan-500/20 hover:bg-slate-900/30 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Category Icon tag */}
                <div className="flex items-center justify-between text-[9px] font-mono text-gray-500 select-none">
                  <span className="uppercase">{tech.cat}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/40 group-hover:bg-cyan-400 transition-colors" />
                </div>

                {/* Tech name */}
                <p className="font-sans font-semibold text-sm sm:text-base text-gray-200 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                  {tech.name}
                </p>
              </div>

              {/* Base connector lines representing Vercel/Stripe grid details */}
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/0 to-transparent group-hover:via-cyan-500/30 mt-4 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
