import { Briefcase, Calendar, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { experiences } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-[#030303] relative">
      <div className="absolute top-[20%] right-0 w-[350px] h-[350px] bg-blue-600/5 rounded-full blur-[110px] -z-10" />
      <div className="absolute bottom-[20%] left-0 w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[110px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16 sm:mb-24">
          <h2 className="text-xs font-mono tracking-[0.2em] text-cyan-400 uppercase">04 / Journey</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Professional Experience
          </h3>
          <p className="text-gray-400 text-sm max-w-xl mx-auto font-sans">
            A history of practical accomplishments across enterprise software development and analytics engineering.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[9px] top-1 flex items-center justify-center w-[17px] h-[17px] rounded-full bg-black border-2 border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              </div>

              {/* Float Role & Period Indicator (on md+ viewports, shows on left side of line) */}
              <div className="hidden md:block absolute -left-32 top-1.5 w-24 text-right">
                <span className="font-mono text-xs text-gray-500 font-semibold uppercase block">
                  {exp.period.split(' ')[0]} {exp.period.split(' ')[2] || ''}
                </span>
                <span className="font-mono text-[10px] text-cyan-500/80 tracking-wider">
                  {exp.period.includes('Present') ? 'ACTIVE' : 'COMPLETED'}
                </span>
              </div>

              {/* Experience Info Card */}
              <div className="p-6 rounded-2xl bg-slate-950/45 border border-white/5 hover:border-cyan-500/20 hover:bg-slate-900/20 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Card Title Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div className="space-y-1">
                    <span className="inline-flex items-center space-x-1 font-mono text-xs text-cyan-400 font-semibold">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>{exp.company}</span>
                    </span>
                    <h4 className="text-xl font-bold tracking-tight text-white font-sans">
                      {exp.role}
                    </h4>
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-gray-500 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Highlight Checkmarks */}
                <ul className="space-y-3" aria-label={`Highlights for ${exp.role} at ${exp.company}`}>
                  {exp.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-sm text-gray-300 leading-relaxed font-sans">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400/80 mt-1 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Connector Footer tag */}
                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500 select-none">
                  <span>COMPANY SYSTEM ID: {exp.company.toUpperCase()}</span>
                  <span className="flex items-center space-x-1 text-cyan-500/60 group-hover:text-cyan-400 transition-colors">
                    <span>Explore details</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
