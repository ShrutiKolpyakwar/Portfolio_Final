import { Container } from '../layout/Container';
import { educationData } from '../../data/education';
import { GraduationCap } from 'lucide-react';

export function Education() {
  const cardAccents = [
    {
      meta: 'text-mint-400',
      border: 'hover:border-mint-400/50',
      shadow: 'hover:shadow-[0_0_25px_rgba(100,230,180,0.15)]',
      glow: 'bg-mint-400/20'
    },
    {
      meta: 'text-cyan-400',
      border: 'hover:border-cyan-400/50',
      shadow: 'hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]',
      glow: 'bg-cyan-400/20'
    },
    {
      meta: 'text-indigo-400',
      border: 'hover:border-indigo-400/50',
      shadow: 'hover:shadow-[0_0_25px_rgba(129,140,248,0.15)]',
      glow: 'bg-indigo-400/20'
    }
  ];

  return (
    <Container id="education" className="relative">
      {/* Section Header */}
      <div className="flex items-baseline justify-between">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-slate-100 tracking-tight flex items-center gap-3">
          <GraduationCap className="text-mint-400" size={32} />
          Education
        </h2>
        <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium text-mint-400 bg-navy-800/80 border border-mint-400/30 shadow-[0_0_12px_rgba(100,230,180,0.1)] tracking-wider">
          05 / Education
        </span>
      </div>

      {/* Sleek Theme Divider Line */}
      <div className="h-[1px] bg-gradient-to-r from-mint-400/40 via-navy-border to-transparent w-full mt-4 sm:mt-5 mb-12 sm:mb-16" />

      {/* 3-Column Education Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {educationData.map((edu, idx) => {
          const accent = cardAccents[idx % cardAccents.length];

          return (
            <div
              key={idx}
              className={`relative group bg-navy-800/60 backdrop-blur-xl border border-navy-border/80 rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:bg-navy-700/60 hover:-translate-y-1.5 ${accent.border} ${accent.shadow} overflow-hidden flex flex-col justify-between`}
            >
              {/* Ambient corner glow */}
              <div
                className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-xl opacity-15 group-hover:opacity-35 transition-opacity ${accent.glow} pointer-events-none`}
              />

              <div>
                {/* Top Meta: Years · Score */}
                <div className={`font-mono text-xs sm:text-sm font-semibold tracking-wide ${accent.meta} mb-3 flex items-center gap-2`}>
                  <span>{edu.year}</span>
                  <span className="opacity-60">•</span>
                  <span>{edu.score}</span>
                </div>

                {/* Degree / Grade Title */}
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-100 group-hover:text-white transition-colors leading-snug">
                  {edu.degree}
                </h3>

                {/* Institution Name */}
                <div className="text-sm sm:text-base text-slate-400 font-medium mt-2">
                  {edu.institution}
                </div>
              </div>

              {/* Course details / Description */}
              {edu.details && (
                <p className="text-xs sm:text-sm text-slate-400/90 leading-relaxed mt-5 pt-4 border-t border-navy-border/50">
                  {edu.details}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </Container>
  );
}
