import { Award, Briefcase, GraduationCap, Sparkles, Database, Code2 } from 'lucide-react';
import { motion } from 'motion/react';
import { personalInfo } from '../data';

export default function About() {
  const highlights = [
    {
      icon: <GraduationCap className="w-5 h-5 text-cyan-400" />,
      title: 'Master of Computer Applications',
      description: 'Master of Computer Applications degree emphasizing enterprise architectures, distributed databases, and security.',
    },
    {
      icon: <Award className="w-5 h-5 text-blue-400" />,
      title: 'Data',
      description: 'Professional Data Engineer, Analyst, and Generative AI specialist, validated in big-data transformations.',
    },
    {
      icon: <Database className="w-5 h-5 text-cyan-400" />,
      title: 'Data Engineer & Analyst',
      description: 'Proven capability in engineering ETL streams, optimizing SQL indexing, and deploying pipeline automations.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-blue-400" />,
      title: 'AI Enthusiast',
      description: 'Integrating deep predictive models, OpenCV computer vision arrays, and modern LLM pipelines into active dashboards.',
    },
  ];

  const coreSkills = [
    'C#', '.NET', 'ASP.NET Core', 'SQL Server', 'PostgreSQL', 'React',
    'Node.js', 'Docker', 'Kubernetes', 'Apache Kafka', 'Databricks', 'REST APIs'
  ];

  return (
    <section id="about" className="py-20 sm:py-28 relative bg-[#030303]">
      <div className="absolute top-[10%] right-[5%] w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16 sm:mb-20">
          <h2 className="text-xs font-mono tracking-[0.2em] text-cyan-400 uppercase">01 / Profile</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            About Me
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </div>

        {/* Content Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Block: Narrative Summary */}
          <div className="lg:col-span-6 space-y-6">
            <h4 className="text-2xl font-bold tracking-tight text-white font-sans">
              Bridging the gap between software execution and data analytics.
            </h4>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
              {personalInfo.bio}
            </p>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
              My engineering philosophy revolves around building modular, maintainable, and highly optimized architectures. Whether designing low-latency REST web hooks in <span className="text-white font-semibold">C# / ASP.NET Core</span>, implementing streaming aggregations with <span className="text-white font-semibold">Kafka</span>, or fine-tuning database indices on <span className="text-white font-semibold">PostgreSQL</span>, I focus on delivering seamless performance that translates directly to business value.
            </p>

            {/* Core Tech Grid */}
            <div className="pt-4 space-y-3">
              <span className="font-mono text-xs text-gray-500 uppercase tracking-wider block">Core Competencies Highlight:</span>
              <div className="flex flex-wrap gap-2">
                {coreSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs font-mono bg-blue-950/20 border border-cyan-500/10 text-cyan-300 rounded-lg hover:border-cyan-400/30 hover:bg-cyan-500/5 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Block: Highlight Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-5 rounded-2xl bg-slate-950/40 border border-white/5 hover:border-cyan-500/20 hover:shadow-[0_4px_20px_rgba(6,182,212,0.05)] transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-950/40 border border-cyan-500/20 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-cyan-500/5 transition-all duration-300">
                    {highlight.icon}
                  </div>
                  <h5 className="font-sans font-bold text-base text-white tracking-tight">
                    {highlight.title}
                  </h5>
                  <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
