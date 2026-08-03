import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data';
import { Project } from '../types';
import { Github, ExternalLink, Code2, Check, ArrowRight, Layers, Eye, ChevronDown, ChevronUp } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'analytics' | 'fullstack' | 'ai'>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack & APIs' },
    { id: 'analytics', label: 'Data Analytics' },
    { id: 'ai', label: 'AI & OpenCV' },
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  const toggleExpand = (id: string) => {
    if (expandedProjectId === id) {
      setExpandedProjectId(null);
    } else {
      setExpandedProjectId(id);
    }
  };

  // Get modern themed background indicators based on category
  const getCategoryTheme = (category: string) => {
    switch (category) {
      case 'ai':
        return 'from-purple-500/10 to-indigo-500/10 border-indigo-500/20 text-indigo-300';
      case 'analytics':
        return 'from-cyan-500/10 to-blue-500/10 border-cyan-500/20 text-cyan-300';
      case 'fullstack':
        return 'from-emerald-500/10 to-teal-500/10 border-emerald-500/20 text-emerald-300';
      default:
        return 'from-slate-500/10 to-gray-500/10 border-white/10 text-gray-300';
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#030303] relative border-t border-white/5">
      <div className="absolute top-[30%] left-[10%] w-[400px] h-[400px] bg-cyan-950/10 rounded-full blur-[130px] -z-10" />
      <div className="absolute bottom-[30%] right-[10%] w-[400px] h-[400px] bg-blue-950/10 rounded-full blur-[130px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 text-left">
            <h2 className="text-xs font-mono tracking-[0.2em] text-cyan-400 uppercase">05 / Portfolio</h2>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
              Featured Projects
            </h3>
            <p className="text-gray-400 text-sm max-w-lg font-sans">
              A list of advanced microservices, streaming dashboards, and vision models designed to solve enterprise problems.
            </p>
            <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
          </div>

          {/* Navigation Filter Buttons */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-semibold border whitespace-nowrap cursor-pointer transition-all duration-300 ${
                  filter === cat.id
                    ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                    : 'bg-white/2 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isExpanded = expandedProjectId === project.id;
              const catTheme = getCategoryTheme(project.category);

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="p-6 rounded-2xl bg-slate-950/40 border border-white/5 hover:border-cyan-500/20 hover:bg-slate-900/15 transition-all duration-300 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)] group relative overflow-hidden"
                >
                  <div className="space-y-4">
                    {/* Visual Card Decorative Frame - Vercel Like Mock Dashboard */}
                    <div className="w-full h-36 rounded-xl bg-slate-950/80 border border-white/5 overflow-hidden relative flex items-center justify-center p-3">
                      {/* Grid lines */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:1rem_1rem]" />
                      
                      {/* Dashboard mock elements based on project category */}
                      {project.category === 'ai' && (
                        <div className="relative w-full h-full flex flex-col justify-between font-mono text-[9px] text-indigo-400/70 p-1.5">
                          <div className="flex justify-between items-center">
                            <span>[OPENCV_CAM_STREAM]</span>
                            <span className="text-red-500 flex items-center space-x-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                              <span>LIVE</span>
                            </span>
                          </div>
                          {/* Face mesh wireframe */}
                          <div className="w-16 h-16 rounded-full border border-dashed border-indigo-500/30 mx-auto flex items-center justify-center">
                            <div className="w-8 h-4 rounded-full border border-indigo-400/40" />
                          </div>
                          <div className="flex justify-between text-[8px] text-gray-500">
                            <span>EAR: 0.28 (ALERT)</span>
                            <span>YAWN_FREQ: 0.05/MIN</span>
                          </div>
                        </div>
                      )}

                      {project.category === 'analytics' && (
                        <div className="relative w-full h-full flex flex-col justify-between font-mono text-[9px] text-cyan-400/70 p-1.5">
                          <div className="flex justify-between">
                            <span>[DATABRICKS_SPARK_LOG]</span>
                            <span>SOH: 94.2%</span>
                          </div>
                          {/* Spark line mockup */}
                          <div className="w-full h-12 flex items-end justify-between px-2">
                            <div className="w-2 bg-cyan-500/10 h-6 border-t border-cyan-400/40 rounded-t" />
                            <div className="w-2 bg-cyan-500/20 h-10 border-t border-cyan-400/40 rounded-t" />
                            <div className="w-2 bg-cyan-500/15 h-8 border-t border-cyan-400/40 rounded-t" />
                            <div className="w-2 bg-cyan-500/30 h-12 border-t border-cyan-400/40 rounded-t" />
                            <div className="w-2 bg-cyan-500/20 h-7 border-t border-cyan-400/40 rounded-t" />
                            <div className="w-2 bg-cyan-500/40 h-14 border-t border-cyan-400/40 rounded-t" />
                          </div>
                          <div className="flex justify-between text-[8px] text-gray-500">
                            <span>STABLE RUNTIME</span>
                            <span>VOLTAGE: 3.7V</span>
                          </div>
                        </div>
                      )}

                      {project.category === 'fullstack' && (
                        <div className="relative w-full h-full flex flex-col justify-between font-mono text-[9px] text-emerald-400/70 p-1.5">
                          <div className="flex justify-between">
                            <span>[ASP.NET_MICRO_CONTROLLER]</span>
                            <span className="text-emerald-400">200_OK</span>
                          </div>
                          {/* Code snippets */}
                          <div className="text-[8px] text-gray-500 space-y-0.5 text-left">
                            <p>{"[HttpGet(\"audit-records\")]"}</p>
                            <p>{"public async Task<IActionResult> GetAuditLogs() {"}</p>
                            <p className="pl-3">{"return Ok(await _repo.FetchAll());"}</p>
                            <p>{"}"}</p>
                          </div>
                          <div className="flex justify-between text-[8px] text-gray-500">
                            <span>PORT: 5001</span>
                            <span>KAFKA: DISPATCHED</span>
                          </div>
                        </div>
                      )}

                      {/* Glowing Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60" />
                    </div>

                    {/* Category Tag Badge */}
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono border uppercase tracking-wider ${catTheme}`}>
                        {project.category === 'ai' ? 'OpenCV / AI' : project.category === 'analytics' ? 'Analytics' : 'Full Stack'}
                      </span>
                      <span className="font-mono text-[10px] text-gray-500 select-none">#{idx + 1}</span>
                    </div>

                    {/* Project Title and desc */}
                    <div className="space-y-1.5 text-left">
                      <h4 className="text-lg font-bold tracking-tight text-white font-sans group-hover:text-cyan-400 transition-colors">
                        {project.name}
                      </h4>
                      <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    {/* Technology Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tech.map((tag, tIdx) => (
                        <span key={tIdx} className="px-2 py-0.5 text-[10px] font-mono bg-white/2 border border-white/5 text-gray-400 rounded-md">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Key Features Accordion */}
                    <div className="pt-2">
                      <button
                        onClick={() => toggleExpand(project.id)}
                        className="flex items-center space-x-1.5 font-mono text-xs text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="w-4 h-4" />
                            <span>Hide Key Features</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4 h-4" />
                            <span>View Key Features</span>
                          </>
                        )}
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden mt-3"
                          >
                            <ul className="pl-3 border-l-2 border-cyan-500/20 space-y-2 py-1 text-left" aria-label="Key features">
                              {project.features.map((feat, fIdx) => (
                                <li key={fIdx} className="flex items-start space-x-2 text-xs text-gray-300 font-sans">
                                  <Check className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </div>

                  {/* Actions (GitHub Source / External Details) */}
                  <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1.5 font-mono text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
                      aria-label={`View code on GitHub for ${project.name}`}
                    >
                      <Github className="w-4 h-4" />
                      <span>source_code()</span>
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1.5 font-mono text-xs text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                        aria-label={`View Live Demo of ${project.name}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>live_demo()</span>
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
