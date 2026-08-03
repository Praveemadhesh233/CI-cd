import { Award, ShieldAlert, Sparkles, Database, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { certifications } from '../data';

export default function Certifications() {
  const getBadgeIcon = (id: string) => {
    switch (id) {
      case 'cert-1':
        return <Database className="w-6 h-6 text-cyan-400" />;
      case 'cert-2':
        return <Award className="w-6 h-6 text-blue-400" />;
      case 'cert-3':
        return <Sparkles className="w-6 h-6 text-purple-400" />;
      default:
        return <Award className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="certifications" className="py-20 sm:py-28 bg-[#030303] relative border-t border-b border-white/5">
      <div className="absolute top-[10%] left-1/2 transform -translate-x-1/2 w-[400px] h-[400px] bg-blue-950/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16 sm:mb-20">
          <h2 className="text-xs font-mono tracking-[0.2em] text-cyan-400 uppercase">06 / Credentials</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Certifications
          </h3>
          <p className="text-gray-400 text-sm max-w-xl mx-auto font-sans">
            Professional enterprise credentials validating big-data architecture, streaming pipelines, and AI engineering standards.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-slate-950/40 border border-white/5 hover:border-cyan-500/20 hover:bg-slate-900/15 hover:shadow-[0_4px_25px_rgba(6,182,212,0.06)] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="space-y-4">
                {/* Visual Icon Header Node */}
                <div className="w-12 h-12 rounded-2xl bg-blue-950/40 border border-cyan-500/20 flex items-center justify-center group-hover:border-cyan-400/50 transition-colors">
                  {getBadgeIcon(cert.id)}
                </div>

                {/* Info Text */}
                <div className="space-y-1 text-left">
                  <h4 className="font-sans font-bold text-base text-white tracking-tight leading-snug group-hover:text-cyan-400 transition-colors">
                    {cert.title}
                  </h4>
                  <p className="font-sans text-xs text-gray-500">
                    Issuer: <strong className="text-gray-400 font-medium">{cert.issuer}</strong>
                  </p>
                </div>
              </div>

              {/* Status footer with verified badge */}
              <div className="pt-5 mt-5 border-t border-white/5 flex items-center justify-between">
                <span className="font-mono text-xs text-gray-500">{cert.year}</span>
                <span className="inline-flex items-center space-x-1 font-mono text-[10px] text-green-400 font-bold bg-green-500/5 px-2 py-0.5 rounded border border-green-500/20">
                  <Check className="w-3 h-3" />
                  <span>VERIFIED</span>
                </span>
              </div>

              {/* Grid Decorative Overlay */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-cyan-500/5 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
