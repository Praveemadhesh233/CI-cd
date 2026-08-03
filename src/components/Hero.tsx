import { useEffect, useState } from 'react';
import { Download, FileText, ArrowRight, MessageSquare, Code2, Terminal, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { personalInfo } from '../data';

export default function Hero() {
  const [typingText, setTypingText] = useState('');
  const fullText = 'Software Developer & Data Engineer';
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setTypingText((prev) => prev + fullText.charAt(index));
        setIndex((prev) => prev + 1);
      }, 55);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Mock code animation states
  const [activeStep, setActiveStep] = useState(0);
  const terminalSteps = [
    {
      title: 'Initialize .NET API Microservice',
      command: 'dotnet run --project Breakthru.Api',
      outputs: [
        'ℹ Building project sources...',
        '✔ Compilation succeeded. 0 Warnings, 0 Errors.',
        'ℹ Hosting environment: Production',
        '⚡ Listening on: https://localhost:5001',
        '💾 DB Connection PostgreSQL [Active] (Latency: 2ms)'
      ]
    },
    {
      title: 'Execute Databricks Spark Pipeline',
      command: 'spark-submit --master local[*] databricks_etl.py',
      outputs: [
        '✦ SparkSession created successfully.',
        '📥 Ingesting industrial sensor stream analytics...',
        '📊 Computing state-of-health decay formulas...',
        '💾 Overwriting delta table: dbfs:/mnt/battery/health_logs',
        '✔ Pipeline completed successfully in 1.45s'
      ]
    },
    {
      title: 'Deploy Production Web Client',
      command: 'npm run build && docker compose up -d',
      outputs: [
        '⚡ vite v6.2.3 building for production...',
        '✓ 45 modules transformed.',
        '📁 dist/assets/index-9e4a.js  142.50 kB │ gzip: 44.82 kB',
        '📦 Container breakthru-portal-web [running]',
        '🚀 Ingress routed to production cluster!'
      ]
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % terminalSteps.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [terminalSteps.length]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-24 sm:pt-28 md:pt-32 pb-16 relative overflow-hidden bg-radial from-slate-950 via-[#030303] to-[#030303]"
    >
      {/* Premium Background Grid Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-25" />
      
      {/* Decorative Blur Spheres (Vercel/Linear Style) */}
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] -z-10 animate-pulse duration-10000" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[100px] -z-10 animate-pulse duration-8000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Details */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* Tag Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-mono"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Available for Full-time Roles</span>
            </motion.div>

            {/* Main Greeting Typography */}
            <div className="space-y-3">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-gray-400 font-mono text-base tracking-wide"
              >
                Hello, I'm
              </motion.p>
              
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white font-sans leading-tight"
              >
                Praveen M
              </motion.h1>

              {/* Typing Animated Subtitle */}
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl sm:text-2xl md:text-3xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 font-sans min-h-[36px] sm:min-h-[40px]"
              >
                {typingText}
                <span className="text-cyan-400 animate-blink">|</span>
              </motion.h2>
            </div>

            {/* Recruiting Oriented Bio */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl font-sans"
            >
              Enterprise-ready Software Developer and Databricks Certified professional specializing in high-throughput <strong className="text-white font-semibold">.NET REST APIs</strong>, robust database queries in <strong className="text-white font-semibold">SQL</strong>, and scalable <strong className="text-white font-semibold">React</strong> web apps. Passionate about structuring clean modular code, optimizing ETL pipelines, and delivering production-grade AI-powered dashboards.
            </motion.p>

            {/* Grid of Highlight Competencies */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs text-gray-500"
            >
              <div className="flex items-center space-x-2 bg-white/2 p-2 rounded-lg border border-white/5">
                <Code2 className="w-4 h-4 text-cyan-400" />
                <span>.NET & C#</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/2 p-2 rounded-lg border border-white/5">
                <Terminal className="w-4 h-4 text-blue-400" />
                <span>REST APIs</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/2 p-2 rounded-lg border border-white/5">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>SQL / Postgres</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/2 p-2 rounded-lg border border-white/5">
                <Download className="w-4 h-4 text-blue-400" />
                <span>Databricks</span>
              </div>
            </motion.div>

            {/* Hero CTA Call-to-action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
            >
              {/* Immediate PDF Resume Download */}
              <a
                href={personalInfo.resumeUrl}
                download="Praveen_M_Resume.pdf"
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold text-sm hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 group cursor-pointer"
                aria-label="Download Praveen M's Resume PDF"
              >
                <Download className="w-4.5 h-4.5 group-hover:translate-y-0.5 transition-transform" />
                <span>Download Resume (PDF)</span>
              </a>

              {/* View Projects Link */}
              <button
                onClick={() => handleScrollTo('projects')}
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-blue-950/40 hover:bg-blue-900/40 border border-white/10 hover:border-cyan-500/30 text-white font-medium text-sm transition-all duration-300 group cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Contact Me Link */}
              <button
                onClick={() => handleScrollTo('contact')}
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl text-gray-400 hover:text-white font-medium text-sm transition-colors group cursor-pointer"
              >
                <MessageSquare className="w-4.5 h-4.5 text-cyan-400 mr-1" />
                <span>Contact Me</span>
              </button>
            </motion.div>
          </div>

          {/* Right Hero Interactive Code Terminal */}
          <div className="lg:col-span-5 h-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-full max-w-[460px] bg-slate-950/70 border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-md"
            >
              {/* Terminal Window Header Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/60 border-b border-white/5 font-mono text-xs text-gray-400">
                <div className="flex items-center space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40" />
                </div>
                <span className="flex items-center space-x-1 font-mono text-[11px] text-gray-500 select-none">
                  <Terminal className="w-3.5 h-3.5 text-cyan-500/70" />
                  <span>task_runner.sh</span>
                </span>
                <span className="text-[10px] text-cyan-400/50 uppercase select-none">Active</span>
              </div>

              {/* Terminal Body Screen */}
              <div className="p-5 font-mono text-[12px] leading-relaxed text-gray-300 min-h-[300px] flex flex-col justify-between">
                
                {/* Steps Cycle Tab Indicators */}
                <div className="flex items-center space-x-2 pb-4 border-b border-white/5 overflow-x-auto scrollbar-none">
                  {terminalSteps.map((step, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveStep(idx)}
                      className={`px-2.5 py-1 rounded text-[10px] whitespace-nowrap cursor-pointer transition-colors ${
                        activeStep === idx
                          ? 'bg-blue-950/50 text-cyan-400 border border-cyan-500/20'
                          : 'text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      {idx + 1}. {step.title.split(' ')[1] || step.title}
                    </button>
                  ))}
                </div>

                {/* Simulated Command and Logging */}
                <div className="flex-1 pt-4 space-y-3">
                  <div className="flex items-center space-x-2 text-cyan-400">
                    <span className="text-gray-500 select-none">$</span>
                    <span className="font-semibold text-white">{terminalSteps[activeStep].command}</span>
                  </div>

                  {/* Animated steps logs */}
                  <div className="space-y-1.5 font-sans font-mono text-[11px]">
                    {terminalSteps[activeStep].outputs.map((line, lineIdx) => {
                      let colorClass = 'text-gray-400';
                      if (line.startsWith('✔') || line.startsWith('✓')) colorClass = 'text-green-400';
                      else if (line.startsWith('⚡') || line.startsWith('✦')) colorClass = 'text-cyan-400';
                      else if (line.startsWith('📁')) colorClass = 'text-blue-300';
                      else if (line.startsWith('📦')) colorClass = 'text-indigo-400';
                      
                      return (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: lineIdx * 0.1 }}
                          key={lineIdx}
                          className={`flex items-start space-x-2 ${colorClass}`}
                        >
                          <span>{line}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Terminal Status Footer */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-500">
                  <span className="flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span>Server: OK</span>
                  </span>
                  <span>UTC 2026-07-20</span>
                  <span className="text-cyan-500/70">Breakthru-Engine v1.2</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
