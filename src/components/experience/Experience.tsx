import { Container } from '../layout/Container';
import { experienceData } from '../../data/experience';
import { Briefcase } from 'lucide-react';

export function Experience() {
  return (
    <Container id="experience" className="relative bg-gradient-to-b from-navy-900 via-navy-800/40 to-navy-900 border-y border-navy-border/40">
      {/* Decorative glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-mint-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Section Header */}
      <div className="flex items-baseline justify-between">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-slate-100 tracking-tight flex items-center gap-3">
          <Briefcase className="text-mint-400" size={32} />
          Experience
        </h2>
        <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium text-mint-400 bg-navy-800/80 border border-mint-400/30 shadow-[0_0_12px_rgba(100,230,180,0.1)] tracking-wider">
          02 / Experience
        </span>
      </div>

      {/* Sleek Theme Divider Line */}
      <div className="h-[1px] bg-gradient-to-r from-mint-400/40 via-navy-border to-transparent w-full mt-4 sm:mt-5 mb-12 sm:mb-16" />
      
      <div className="max-w-4xl mx-auto space-y-12">
        {experienceData.map((job) => (
          <div key={job.id} className="relative pl-8 md:pl-0">
            {/* Timeline line for mobile */}
            <div className="md:hidden absolute left-[15px] top-2 bottom-[-48px] w-[2px] bg-navy-border last:bottom-0"></div>
            
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              <div className="md:w-1/4 md:text-right relative">
                {/* Timeline node for desktop */}
                <div className="hidden md:block absolute right-[-29px] top-2 w-4 h-4 rounded-full bg-navy-900 border-2 border-mint-400 z-10"></div>
                {/* Timeline node for mobile */}
                <div className="md:hidden absolute left-[-21px] top-2 w-4 h-4 rounded-full bg-navy-900 border-2 border-mint-400 z-10"></div>
                
                <div className="text-slate-400 font-mono text-sm mt-1">{job.duration}</div>
              </div>
              
              <div className="md:w-3/4 glass-card p-6 md:p-8 relative">
                <h3 className="text-2xl font-bold font-heading text-slate-100">{job.role}</h3>
                <div className="text-mint-400 font-medium mb-6">{job.company}</div>
                
                <ul className="space-y-3">
                  {job.responsibilities.map((task, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300">
                      <span className="text-mint-400 mt-1.5 flex-shrink-0">▹</span>
                      <span className="leading-relaxed">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Desktop timeline line */}
            <div className="hidden md:block absolute left-[25%] right-0 top-0 bottom-[-48px] w-[2px] bg-navy-border -translate-x-1/2 last:bottom-0"></div>
          </div>
        ))}
      </div>
    </Container>
  );
}
