import React from 'react';
import { SKILL_CATEGORIES } from '../constants';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Tooltip } from 'recharts';
import Badge from './ui/Badge';
import Reveal from './ui/Reveal';

const skillData = [
  { subject: 'Python', A: 90, fullMark: 100 },
  { subject: 'LLMs/RAG', A: 85, fullMark: 100 },
  { subject: 'Computer Vision', A: 80, fullMark: 100 },
  { subject: 'Algorithms', A: 88, fullMark: 100 },
  { subject: 'Data Science', A: 75, fullMark: 100 },
  { subject: 'ML Theory', A: 82, fullMark: 100 },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 bg-[#F8F9FB] dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800/50">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="mb-16">
            <span className="text-sm font-mono text-indigo-500 dark:text-indigo-400 uppercase tracking-widest mb-4 block">
              02. Arsenal
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-slate-900 dark:text-white mb-6">
              Core Competencies
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            return (
              <Reveal key={idx} delay={idx * 100} className="h-full">
                <div 
                  className="h-full bg-white dark:bg-slate-900/30 p-6 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <Icon className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    {category.skills.map((skill) => (
                      <div key={skill} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                         <div className="w-1 h-1 bg-slate-300 dark:bg-slate-600 rounded-full mr-2.5" />
                         {skill}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={400}>
          <div className="bg-white dark:bg-slate-900/30 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center">
              <div className="w-full md:w-1/3 mb-8 md:mb-0 md:pr-8 text-center md:text-left">
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-4">
                  Proficiency Matrix
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  A visual representation of my technical strengths. While I specialize in Python and Generative AI, I maintain a balanced understanding of core CS fundamentals and mathematical theory.
                </p>
              </div>
              <div className="w-full md:w-2/3 h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={skillData}>
                    <PolarGrid stroke="#94a3b8" strokeOpacity={0.15} />
                    <PolarAngleAxis 
                        dataKey="subject" 
                        tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'JetBrains Mono', fontWeight: 500 }} 
                    />
                    <Radar
                      name="Proficiency"
                      dataKey="A"
                      stroke="#6366f1"
                      strokeWidth={2}
                      fill="#6366f1"
                      fillOpacity={0.2}
                    />
                    <Tooltip 
                        contentStyle={{ borderRadius: '4px', border: '1px solid #334155', background: '#0f172a', color: '#fff', fontSize: '12px', fontFamily: 'Inter' }}
                        itemStyle={{ color: '#fff' }}
                        cursor={{ stroke: '#6366f1', strokeWidth: 1 }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;