import React from 'react';
import { PROJECTS } from '../constants';
import { ArrowUpRight, Github, Code2, Database } from 'lucide-react';
import Badge from './ui/Badge';
import Reveal from './ui/Reveal';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 bg-slate-50 dark:bg-[#0B1120] relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="mb-16">
            <span className="text-sm font-mono text-indigo-500 dark:text-indigo-400 uppercase tracking-widest mb-4 block">
              03. Selected Work
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-slate-900 dark:text-white mb-6">
               Project Highlights
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl font-light text-lg">
              A curation of research implementations, system designs, and production-ready applications.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col space-y-8">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 100}>
              <div 
                className="group relative bg-white dark:bg-slate-900/40 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none hover:-translate-y-1"
              >
                <div className="flex flex-col lg:flex-row h-full">
                  
                  {/* Content */}
                  <div className="p-8 lg:p-10 lg:w-3/5 flex flex-col">
                     <div className="flex items-center space-x-3 mb-4">
                        <Badge variant="outline" className="border-indigo-200 text-indigo-700 dark:border-indigo-900 dark:text-indigo-300">
                          {project.category}
                        </Badge>
                        <span className="text-xs font-mono text-slate-400 dark:text-slate-500">2024</span>
                     </div>

                     <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                       {project.title}
                     </h3>
                     
                     <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                       {project.shortDescription}
                     </p>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center">
                            <Database className="w-3 h-3 mr-2 text-slate-400" />
                            Challenge
                          </h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {project.problem}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center">
                            <Code2 className="w-3 h-3 mr-2 text-slate-400" />
                            Solution
                          </h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {project.approach}
                          </p>
                        </div>
                     </div>

                     <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <span key={tech} className="px-2 py-1 text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 rounded">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center space-x-4 pl-4">
                          {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors transform hover:scale-110 duration-200">
                              <Github className="w-5 h-5" />
                            </a>
                          )}
                          {project.demoUrl && (
                            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors transform hover:scale-110 duration-200">
                              <ArrowUpRight className="w-5 h-5" />
                            </a>
                          )}
                        </div>
                     </div>
                  </div>

                  {/* Metrics Sidebar */}
                  <div className="lg:w-2/5 bg-slate-50 dark:bg-slate-900/60 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 p-8 lg:p-10 flex flex-col justify-center">
                     <h4 className="text-xs font-mono text-slate-500 dark:text-slate-500 uppercase tracking-widest mb-6">
                       Impact & Metrics
                     </h4>
                     <ul className="space-y-6">
                       {project.metrics.map((metric, i) => (
                         <li key={i} className="flex items-start group/metric">
                           <div className="mt-1 mr-4 w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover/metric:scale-150 transition-transform duration-300" />
                           <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                             {metric}
                           </span>
                         </li>
                       ))}
                     </ul>
                  </div>

                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;