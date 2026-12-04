import { Container } from '../layout/Container';
import { aboutData } from '../../data/about';

export function About() {
  const { title, sectionNumber, stats, badges } = aboutData;
  const accentStyles = {
    mint: {
      text: 'text-mint-400',
      glow: 'bg-mint-400/20',
      border: 'hover:border-mint-400/50',
      shadow: 'hover:shadow-[0_0_20px_rgba(100,230,180,0.15)]',
      dot: 'bg-mint-400'
    },
    cyan: {
      text: 'text-cyan-400',
      glow: 'bg-cyan-400/20',
      border: 'hover:border-cyan-400/50',
      shadow: 'hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]',
      dot: 'bg-cyan-400'
    },
    indigo: {
      text: 'text-indigo-400',
      glow: 'bg-indigo-400/20',
      border: 'hover:border-indigo-400/50',
      shadow: 'hover:shadow-[0_0_20px_rgba(129,140,248,0.15)]',
      dot: 'bg-indigo-400'
    },
    emerald: {
      text: 'text-emerald-400',
      glow: 'bg-emerald-400/20',
      border: 'hover:border-emerald-400/50',
      shadow: 'hover:shadow-[0_0_20px_rgba(52,211,153,0.15)]',
      dot: 'bg-emerald-400'
    }
  };

  const badgeDots = {
    mint: 'bg-mint-400',
    cyan: 'bg-cyan-400',
    indigo: 'bg-indigo-400',
    emerald: 'bg-emerald-400'
  };

  return (
    <Container id="about" className="relative">
      {/* Section Header with Theme-Matched Badge */}
      <div className="flex items-baseline justify-between">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-slate-100 tracking-tight">
          {title}
        </h2>
        <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium text-mint-400 bg-navy-800/80 border border-mint-400/30 shadow-[0_0_12px_rgba(100,230,180,0.1)] tracking-wider">
          {sectionNumber}
        </span>
      </div>

      {/* Sleek Theme Divider Line */}
      <div className="h-[1px] bg-gradient-to-r from-mint-400/40 via-navy-border to-transparent w-full mt-4 sm:mt-5 mb-8 sm:mb-12" />

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Shruti's Summary & Real Details */}
        <div className="lg:col-span-7 flex flex-col gap-5 text-slate-300 text-base sm:text-lg leading-relaxed">
          <p>
            I am a <strong className="text-slate-100 font-semibold">Software Engineer Trainee</strong> at{' '}
            <strong className="text-mint-400 font-semibold">IZZKI Tech Solution</strong> and a{' '}
            <strong className="text-slate-100 font-semibold">B.E. Computer Science Engineering</strong> student (
            <span className="text-indigo-300 font-semibold">2026 Batch, SSGMCE Shegaon</span>).
            I specialize in developing responsive business dashboards, reliable full-stack applications, and scalable REST API architectures.
          </p>

          <p>
            My practical experience includes implementing partner onboarding workflows, integrating{' '}
            <strong className="text-slate-100 font-semibold">WhatsApp webhooks & CRM solutions</strong>, and ensuring application quality with{' '}
            <strong className="text-mint-400 font-semibold">Manual testing</strong>. In addition, I have Basic hands-on experience in{' '}
            <strong className="text-cyan-400 font-semibold">Data Analytics with Python</strong> and generating interactive visual insights.
          </p>

          <p>
            As a <strong className="text-slate-100 font-semibold">Carrer Buddy , Mentor & Alumni Speaker at Wadhwani Foundation</strong>, I actively guide students in technical preparation and industry readiness — focused on solving real-world challenges across{' '}
            <strong className="text-mint-400 font-semibold">Technical</strong> and{' '}
            <strong className="text-cyan-400 font-semibold">Soft Skills </strong>.
          </p>

          {/* Quick Skill Highlights */}
          <div className="flex flex-wrap gap-2.5 pt-3">
            {badges.map((badge) => (
              <span
                key={badge.name}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-navy-800/80 border border-navy-border text-xs font-medium text-slate-300 hover:border-mint-400/40 transition-colors shadow-sm"
              >
                <span className={`w-2 h-2 rounded-full ${badgeDots[badge.color as keyof typeof badgeDots]}`} />
                {badge.name}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: 2x2 Metric Cards (Cohesive Theme Style) */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-5">
          {stats.map((stat) => {
            const currentStyle = accentStyles[stat.accent];

            return (
              <div
                key={stat.id}
                className={`relative group bg-navy-800/60 backdrop-blur-xl border border-navy-border/80 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:bg-navy-700/70 hover:-translate-y-1 ${currentStyle.border} ${currentStyle.shadow} overflow-hidden flex flex-col justify-between`}
              >
                {/* Ambient corner glow */}
                <div
                  className={`absolute -right-6 -bottom-6 w-20 h-20 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity ${currentStyle.glow} pointer-events-none`}
                />

                <div>
                  <div
                    className={`text-3xl sm:text-4xl font-extrabold font-heading tracking-tight leading-none group-hover:scale-105 transition-transform duration-300 ${currentStyle.text}`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-semibold tracking-wider text-slate-300 uppercase mt-2.5">
                    {stat.label}
                  </div>
                </div>

                <div className="text-[11px] font-mono text-slate-400 mt-3 pt-3 border-t border-navy-border/50 flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${currentStyle.dot}`} />
                  <span className="truncate">{stat.detail}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Container>
  );
}
