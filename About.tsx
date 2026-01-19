import React from 'react';
import Reveal from './ui/Reveal';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-white dark:bg-[#0B1120]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-sm font-mono text-indigo-500 dark:text-indigo-400 uppercase tracking-widest mb-4 block">
                01. Profile
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-slate-900 dark:text-white mb-8">
                A researcher's curiosity with an <br />
                engineer's precision.
              </h2>
              <div className="prose prose-lg prose-slate dark:prose-invert text-slate-600 dark:text-slate-400 font-light">
                <p className="mb-6">
                  I am a Generative AI & Machine Learning Engineer focused on bridging the gap between theoretical research and scalable production systems. My work primarily revolves around <strong>Large Language Models (LLMs)</strong> and <strong>Computer Vision</strong>.
                </p>
                <p className="mb-6">
                  Currently, I am exploring the frontiers of retrieval-augmented generation (RAG) and efficient model inference. I treat every project as an experiment—hypothesizing, building, measuring, and refining.
                </p>
                <p>
                  My goal is to join a forward-thinking AI team where I can contribute to foundational models or applied AI systems that solve complex, unstructured problems.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 relative">
            <Reveal delay={200}>
              <div className="relative group">
                {/* Decorative Elements */}
                <div className="absolute -inset-4 border border-slate-200 dark:border-slate-800 rounded-2xl opacity-50 rotate-3 transition-transform group-hover:rotate-6 duration-500" />
                <div className="absolute -inset-4 border border-slate-200 dark:border-slate-800 rounded-2xl opacity-50 -rotate-3 transition-transform group-hover:-rotate-6 duration-500" />
                
                {/* Image Container */}
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-2xl border border-slate-200 dark:border-slate-700">
                  <div className="absolute inset-0 bg-indigo-500/10 dark:bg-indigo-500/20 mix-blend-overlay z-10 transition-opacity duration-500 group-hover:opacity-0" />
                  {/* PLACEHOLDER: Replace src with your actual photo URL */}
                  <img
                    src="/images/omshende.png"
                    alt="Om Shende"
                    className="w-full h-full object-cover filter grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  
                  {/* Overlay Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white font-display font-semibold text-lg">Om Shende</p>
                    <p className="text-indigo-200 text-sm font-mono">AI / ML Engineer</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;