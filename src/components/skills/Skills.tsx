import { Container } from '../layout/Container';
import { skillsData } from '../../data/skills';
import { Code2, Sparkles } from 'lucide-react';

export function Skills() {
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <Container id="skills" className="relative bg-navy-800/20 border-y border-navy-border/30 overflow-hidden">
      {/* Decorative central glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-mint-400/5 rounded-[100%] blur-[90px] pointer-events-none"></div>

      {/* Section Header */}
      <div className="flex items-baseline justify-between">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-slate-100 tracking-tight flex items-center gap-3">
          <Code2 className="text-mint-400" size={32} />
          Skills
        </h2>
        <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium text-mint-400 bg-navy-800/80 border border-mint-400/30 shadow-[0_0_12px_rgba(100,230,180,0.1)] tracking-wider">
          04 / Skills
        </span>
      </div>

      {/* Sleek Theme Divider Line */}
      <div className="h-[1px] bg-gradient-to-r from-mint-400/40 via-navy-border to-transparent w-full mt-4 sm:mt-5 mb-12 sm:mb-16" />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillsData.map((category) => (
          <div 
            key={category.title} 
            onMouseMove={handleCardMouseMove}
            className="glass-card p-6 sm:p-7 relative overflow-hidden group hover:border-mint-400/50 hover:shadow-xl hover:shadow-mint-400/5 transition-all duration-300 hover:-translate-y-1.5"
          >
            {/* Dynamic Spotlight */}
            <div 
              className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
              style={{
                background: 'radial-gradient(350px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(100,230,180,0.12), transparent 80%)'
              }}
            />

            <div className="relative z-10">
              <h3 className="text-xl font-heading font-semibold text-slate-100 mb-6 pb-3 border-b border-navy-border flex items-center justify-between">
                <span>{category.title}</span>
                <Sparkles size={16} className="text-mint-400/70 group-hover:rotate-12 transition-transform duration-300" />
              </h3>
              
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <div 
                    key={skill.name} 
                    className="px-3.5 py-1.5 rounded-lg bg-navy-800/80 border border-navy-border/80 text-slate-300 text-xs sm:text-sm font-medium hover:border-mint-400/50 hover:bg-mint-400/10 hover:text-mint-300 hover:shadow-[0_0_12px_rgba(100,230,180,0.2)] hover:scale-105 transition-all duration-200 cursor-default flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-mint-400/70" />
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
