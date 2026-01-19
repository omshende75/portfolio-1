import React from 'react';
import { EXPERIENCE } from '../constants';
import Reveal from './ui/Reveal';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32 bg-white dark:bg-[#0B1120]">
      <div className="max-w-4xl mx-auto px-6">
        
        <Reveal>
          <div className="mb-16 text-center">
             <span className="text-sm font-mono text-indigo-500 dark:text-indigo-400 uppercase tracking-widest mb-4 block">
              04. History
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-slate-900 dark:text-white">
              Education & Experience
            </h2>
          </div>
        </Reveal>

        <div className="relative border-l border-slate-200 dark:border-slate-800 ml-3 md:ml-6 space-y-12">
          {EXPERIENCE.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 100}>
              <div className="relative pl-8 md:pl-12">
                {/* Timeline Dot */}
                <div className="absolute -left-[5px] md:-left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-white dark:bg-slate-900 border-2 border-indigo-500" />
                
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-500 mt-1 sm:mt-0 uppercase tracking-wide">
                    {exp.period}
                  </span>
                </div>
                
                <div className="text-base font-medium text-indigo-600 dark:text-indigo-400 mb-4">
                   {exp.company}
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-lg border border-slate-100 dark:border-slate-800/50 hover:border-slate-200 dark:hover:border-slate-700 transition-colors duration-300">
                   <ul className="space-y-3">
                    {exp.description.map((desc, i) => (
                      <li key={i} className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex items-start">
                        <span className="mr-3 mt-1.5 w-1 h-1 rounded-full bg-slate-400 dark:bg-slate-600 flex-shrink-0" />
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;