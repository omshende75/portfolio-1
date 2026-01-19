import React from 'react';
import { ArrowDown, Github, Linkedin, Cpu } from 'lucide-react';
import Button from './ui/Button';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement> | React.MouseEvent<HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-grid-slate-200 dark:bg-grid-slate-800 bg-grid opacity-[0.4] dark:opacity-[0.2]" />
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white dark:via-[#0B1120]/50 dark:to-[#0B1120]" />

      <div className="max-w-5xl mx-auto px-6 z-10 text-center flex flex-col items-center">
        
        <div className="mb-8 inline-flex items-center space-x-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-full px-3 py-1 shadow-sm backdrop-blur-sm opacity-0 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-400 uppercase tracking-widest">
            Open to Opportunities
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-slate-900 dark:text-white mb-8 tracking-tight leading-[1.1] opacity-0 animate-fade-in-up [animation-delay:150ms]">
          Om <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-slate-800 to-slate-500 dark:from-white dark:to-slate-400">
            Shende
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed font-light opacity-0 animate-fade-in-up [animation-delay:300ms]">
          {PERSONAL_INFO.tagline}
        </p>

        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 opacity-0 animate-fade-in-up [animation-delay:450ms]">
          <Button 
            variant="primary" 
            size="lg" 
            href="#projects"
            onClick={(e: any) => handleNavClick(e, '#projects')}
          >
            My Projects
          </Button>
          <Button 
            variant="ghost" 
            size="lg" 
            href="#about"
            onClick={(e: any) => handleNavClick(e, '#about')}
          >
            Read Profile
          </Button>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex items-center space-x-8 text-slate-400 dark:text-slate-500 opacity-0 animate-fade-in-up [animation-delay:600ms]">
           <a href={`https://${PERSONAL_INFO.github}`} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-4" />
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest">
            <Cpu className="w-4 h-4" />
            <span>LLM Specialist</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce opacity-0 animate-fade-in [animation-delay:1000ms]">
        <a 
          href="#about" 
          aria-label="Scroll down"
          onClick={(e) => handleNavClick(e, '#about')}
        >
          <ArrowDown className="w-5 h-5 text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-400 transition-colors" />
        </a>
      </div>
    </section>
  );
};

export default Hero;