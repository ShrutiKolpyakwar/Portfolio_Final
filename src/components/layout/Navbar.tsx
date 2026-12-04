import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Define hover classes for colors
  const colors = {
    green: 'hover:border-emerald-400/30 hover:bg-emerald-400/10 hover:text-emerald-400 hover:shadow-[0_0_15px_rgba(52,211,153,0.2)]',
    blue: 'hover:border-blue-400/30 hover:bg-blue-400/10 hover:text-blue-400 hover:shadow-[0_0_15px_rgba(96,165,250,0.2)]',
    rose: 'hover:border-rose-400/30 hover:bg-rose-400/10 hover:text-rose-400 hover:shadow-[0_0_15px_rgba(251,113,133,0.2)]',
    purple: 'hover:border-purple-400/30 hover:bg-purple-400/10 hover:text-purple-400 hover:shadow-[0_0_15px_rgba(192,132,252,0.2)]',
    yellow: 'hover:border-yellow-400/30 hover:bg-yellow-400/10 hover:text-yellow-400 hover:shadow-[0_0_15px_rgba(250,204,21,0.2)]',
    pink: 'hover:border-pink-400/30 hover:bg-pink-400/10 hover:text-pink-400 hover:shadow-[0_0_15px_rgba(244,114,182,0.2)]'
  };

  const primaryLinks = [
    { name: 'Home', href: '#home', hoverClass: colors.green },
    { name: 'Experience', href: '#experience', hoverClass: colors.rose },
    { name: 'Projects', href: '#projects', hoverClass: colors.purple },
    { name: 'Skills', href: '#skills', hoverClass: colors.yellow },
  ];

  const profileLinks = [
    { name: 'About Me', href: '#about', hoverClass: colors.blue },
    { name: 'Education', href: '#education', hoverClass: colors.yellow },
    { name: 'Certifications', href: '#certifications', hoverClass: colors.blue },
  ];

  return (
    <>
      <header className={`fixed top-0 w-full z-40 transition-all duration-300 animate-slide-down ${isScrolled ? 'bg-navy-900/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="w-full px-6 md:px-12 lg:px-16 flex justify-end items-center gap-4 md:gap-8">
          
          {/* Desktop Navigation (Smart Dropdown Layout) */}
          <nav className="hidden lg:flex items-center gap-2">
            {/* Home Link */}
            <a
              href="#home"
              className={`relative px-4 py-2 text-sm font-medium text-slate-300 rounded-xl border border-slate-700/50 bg-navy-800/50 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-1 group ${colors.green}`}
            >
              Home
            </a>

            {/* Profile Dropdown */}
            <div className="relative group">
              <button className="relative px-4 py-2 text-sm font-medium text-slate-300 rounded-xl border border-slate-700/50 bg-navy-800/50 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] flex items-center gap-1">
                Profile <ChevronDown size={14} className="group-hover:animate-bounce transition-transform duration-300" />
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute top-full mt-2 left-0 w-48 py-2 rounded-xl border border-navy-border bg-navy-800/95 backdrop-blur-xl shadow-2xl opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-50">
                {profileLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-4 py-2.5 text-sm text-slate-300 hover:bg-navy-700 hover:text-cyan-400 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Rest of Primary Links (Experience, Projects, Skills) */}
            {primaryLinks.filter(link => link.name !== 'Home').map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium text-slate-300 rounded-xl border border-slate-700/50 bg-navy-800/50 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-1 group ${link.hoverClass}`}
              >
                {link.name}
              </a>
            ))}

            {/* Contact Link */}
            <a href="#contact" className={`relative px-4 py-2 text-sm font-medium text-slate-300 rounded-xl border border-slate-700/50 bg-navy-800/50 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-1 group ${colors.pink}`}>
              Contact
            </a>
          </nav>

          {/* Resume Button */}
          <a href="/Certificates/Software_Engineer.pdf" target="_blank" rel="noopener noreferrer" className="hidden lg:flex btn-primary py-2.5 px-6 text-sm items-center gap-2 animate-breathe">
            Resume
          </a>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-slate-100 rounded-lg bg-navy-800/80 backdrop-blur-md border border-navy-border hover:border-mint-400/50 hover:text-mint-400 transition-all shadow-sm"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div className={`lg:hidden fixed top-0 right-0 h-full w-[280px] bg-navy-800/95 backdrop-blur-2xl border-l border-navy-border shadow-2xl z-[60] transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b border-navy-border/50">
          <span className="text-lg font-bold text-slate-100">Menu</span>
          <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-400 hover:text-mint-400">
            <X size={24} />
          </button>
        </div>
        <div className="p-6 flex flex-col gap-4 overflow-y-auto h-[calc(100vh-80px)]">
          {[...primaryLinks, ...profileLinks, { name: 'Contact', href: '#contact', hoverClass: colors.pink }].map((link) => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-slate-300 font-medium py-2 hover:text-mint-400 transition-colors">
              {link.name}
            </a>
          ))}
          <a href="/Certificates/Software_Engineer.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center py-3 mt-4">
            Download Resume
          </a>
        </div>
      </div>
      
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-navy-900/60 backdrop-blur-sm z-[55]" onClick={() => setMobileMenuOpen(false)} />
      )}
    </>
  );
}
