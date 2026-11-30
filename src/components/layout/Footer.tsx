import { profileData } from '../../data/profile';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-navy-800/80 backdrop-blur-md py-8 border-t border-navy-border">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-300 text-sm">
          © {currentYear} {profileData.name}. All rights reserved.
        </p>
        
        <div className="flex items-center gap-4">
          <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-mint-400 transition-colors">
            <GithubIcon size={20} />
          </a>
          <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-mint-400 transition-colors">
            <LinkedinIcon size={20} />
          </a>
          <a href={`mailto:${profileData.email}`} className="text-slate-300 hover:text-mint-400 transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
