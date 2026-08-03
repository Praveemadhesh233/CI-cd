import { GraduationCap, Award, Briefcase, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { timelineEvents } from '../data';

export default function Timeline() {
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="w-4 h-4 text-cyan-400" />;
      case 'certification':
        return <Award className="w-4 h-4 text-purple-400" />;
      case 'internship':
        return <Briefcase className="w-4 h-4 text-blue-400" />;
      default:
        return <Briefcase className="w-4 h-4 text-cyan-400" />;
    }
  };

  const getEventBorder = (type: string) => {
    switch (type) {
      case 'education':
        return 'border-cyan-500/20';
      case 'certification':
        return 'border-purple-500/20';
      case 'internship':
        return 'border-blue-500/20';
      default:
        return 'border-white/5';
    }
  };

  return (
    <section id="timeline" className="py-20 sm:py-28 bg-[#030303] relative border-b border-white/5">
      <div className="absolute top-[30%] right-[15%] w-[350px] h-[350px] bg-blue-900/5 rounded-full blur-[120px] -z-10 animate-pulse duration-10000" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16 sm:mb-20">
          <h2 className="text-xs font-mono tracking-[0.2em] text-cyan-400 uppercase">07 / Milestones</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Career Timeline
          </h3>
          <p className="text-gray-400 text-sm max-w-xl mx-auto font-sans">
            An overview of my academic progression, internships, and certification achievements.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </div>

        {/* Unified timeline chain */}
        <div className="relative border-l border-white/10 ml-4 md:mx-auto md:max-w-2xl pl-6 md:pl-0 space-y-10">
          {timelineEvents.map((event, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative md:flex md:items-center"
              >
                {/* Node marker */}
                <div className="absolute -left-[31px] md:left-1/2 md:-translate-x-1/2 top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-slate-950 border border-white/10 z-10 shadow-[0_0_10px_rgba(0,0,0,0.8)]">
                  {getEventIcon(event.type)}
                </div>

                {/* Left/Right offset card layout */}
                <div className={`w-full md:w-[calc(50%-24px)] text-left ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}>
                  <div className={`p-5 rounded-2xl bg-slate-950/40 border ${getEventBorder(event.type)} hover:border-cyan-500/20 hover:bg-slate-900/10 transition-all duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.5)]`}>
                    
                    {/* Event Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 mb-3">
                      <div className="space-y-0.5">
                        <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest block font-bold">
                          {event.type}
                        </span>
                        <h4 className="font-sans font-bold text-base text-white tracking-tight leading-snug">
                          {event.title}
                        </h4>
                        <p className="font-sans text-xs text-gray-400">
                          {event.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center space-x-1 font-mono text-[10px] text-gray-500 whitespace-nowrap">
                        <Calendar className="w-3 h-3" />
                        <span>{event.period}</span>
                      </div>
                    </div>

                    {/* Description narrative */}
                    <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                      {event.description}
                    </p>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
