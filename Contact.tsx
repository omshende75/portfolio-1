import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Mail, Github, Linkedin } from 'lucide-react';
import Button from './ui/Button';
import Reveal from './ui/Reveal';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#F8F9FB] dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800 pt-32 pb-12">
      <div className="max-w-4xl mx-auto px-6 text-center">
        
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-8">
            Ready to collaborate?
          </h2>
          
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto font-light">
            I am currently available for internships and full-time positions. 
            If you are looking for an engineer who builds with curiosity and precision, let's talk.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-20">
            <Button 
              href={`mailto:${PERSONAL_INFO.email}`} 
              variant="primary"
              size="lg"
              className="w-full sm:w-auto shadow-lg hover:shadow-xl"
            >
              <Mail className="w-5 h-5 mr-2" />
              Send an Email
            </Button>
            
            <Button 
              href={`https://${PERSONAL_INFO.linkedin}`} 
              variant="outline"
              size="lg"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-white dark:bg-slate-800"
            >
              <Linkedin className="w-5 h-5 mr-2" />
              Connect on LinkedIn
            </Button>
          </div>
        </Reveal>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-12 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-500">
          <p>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Engineering Portfolio.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
             <a href={`https://${PERSONAL_INFO.github}`} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors">GitHub</a>
             <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;