import { Container } from '../layout/Container';
import { certificationsData } from '../../data/certifications';
import { Award, CheckCircle2, ExternalLink } from 'lucide-react';

export function Certifications() {
  const cardThemes = [
    {
      border: 'hover:border-mint-400/50',
      shadow: 'hover:shadow-[0_0_25px_rgba(100,230,180,0.18)]',
      textHover: 'group-hover:text-mint-400',
      tag: 'text-mint-400',
      spotlight: 'rgba(100, 230, 180, 0.14)'
    },
    {
      border: 'hover:border-cyan-400/50',
      shadow: 'hover:shadow-[0_0_25px_rgba(34,211,238,0.18)]',
      textHover: 'group-hover:text-cyan-400',
      tag: 'text-cyan-400',
      spotlight: 'rgba(34, 211, 238, 0.14)'
    },
    {
      border: 'hover:border-indigo-400/50',
      shadow: 'hover:shadow-[0_0_25px_rgba(129,140,248,0.18)]',
      textHover: 'group-hover:text-indigo-400',
      tag: 'text-indigo-400',
      spotlight: 'rgba(129, 140, 248, 0.14)'
    }
  ];

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <Container id="certifications" className="relative bg-gradient-to-b from-navy-900 via-navy-800/20 to-navy-900 border-t border-navy-border/30">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2"></div>

      {/* Section Header */}
      <div className="flex items-baseline justify-between relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-slate-100 tracking-tight flex items-center gap-3">
          <Award className="text-mint-400" size={32} />
          Certifications
        </h2>
        <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium text-mint-400 bg-navy-800/80 border border-mint-400/30 shadow-[0_0_12px_rgba(100,230,180,0.1)] tracking-wider">
          06 / Certifications
        </span>
      </div>

      {/* Sleek Theme Divider Line */}
      <div className="h-[1px] bg-gradient-to-r from-mint-400/40 via-navy-border to-transparent w-full mt-4 sm:mt-5 mb-12 sm:mb-16 relative z-10" />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {certificationsData.map((cert, idx) => {
          const theme = cardThemes[idx % cardThemes.length];

          return (
            <div
              key={idx}
              onMouseMove={handleCardMouseMove}
              className={`glass-card p-6 sm:p-7 flex flex-col justify-between h-full group ${theme.border} ${theme.shadow} transition-all duration-300 hover:-translate-y-2 relative overflow-hidden`}
            >
              {/* Dynamic Cursor Spotlight Radial Highlight */}
              <div 
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                style={{
                  background: `radial-gradient(350px circle at var(--mouse-x, 0) var(--mouse-y, 0), ${theme.spotlight}, transparent 80%)`
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">{cert.issuer}</span>
                  <Award size={18} className={`${theme.tag} opacity-80 group-hover:scale-110 transition-transform`} />
                </div>
                <h3 className={`text-lg sm:text-xl font-bold font-heading text-slate-100 ${theme.textHover} transition-colors mb-2 leading-snug`}>
                  {cert.name}
                </h3>
              </div>

              <div className="flex justify-between items-center mt-auto pt-5 border-t border-navy-border/50 relative z-10">
                <span className="text-slate-500 font-mono text-xs sm:text-sm">{cert.year}</span>
                {cert.link && cert.link !== '#' ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-mint-400 hover:text-mint-300 text-sm font-medium transition-all group-hover:translate-x-0.5"
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <CheckCircle2 size={13} className={theme.tag} />
                    Verified
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Container>
  );
}
