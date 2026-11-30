import { useState, useEffect, useRef } from 'react';
import { profileData } from '../../data/profile';
import { ArrowRight, Sparkles, Code2, Briefcase, GraduationCap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';

export function Hero() {
  const roles = [profileData.role, "Full-Stack Developer", "Problem Solver", "Data Analyst Enthusiast"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // 3D Tilt State for Photo Card
  const photoCardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    const role = roles[currentRoleIndex];
    let typingSpeed = isDeleting ? 35 : 85;

    if (!isDeleting && currentText === role) {
      typingSpeed = 2200; // Pause at end of word
      setTimeout(() => setIsDeleting(true), typingSpeed);
      return;
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      typingSpeed = 400; // Pause before new word
    }

    const timeout = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? role.substring(0, currentText.length - 1)
          : role.substring(0, currentText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentRoleIndex]);

  const handlePhotoMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!photoCardRef.current) return;
    const rect = photoCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    setTilt({ rotateX, rotateY });
  };

  const handlePhotoMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  // Row 1: Core Engineering, Frontend & Backend (Moving Left)
  const row1Skills = [
    { name: "React", icon: "⚛️" },
    { name: "Python", icon: "🐍" },
    { name: "Node.js", icon: "🟢" },
    { name: "REST APIs", icon: "⚡" },
    { name: "Django", icon: "🦄" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "MongoDB", icon: "🍃" },
    { name: "JavaScript", icon: "🟨" },
    { name: "HTML5 / CSS3", icon: "🌐" },
  ];

  // Row 2: Data Analytics, Testing, Cloud & Automation (Moving Right)
  const row2Skills = [
    { name: "Data Analytics", icon: "📊" },
    { name: "Pandas", icon: "🐼" },
    { name: "NumPy", icon: "🔢" },
    { name: "Matplotlib", icon: "📈" },
    { name: "Scikit-learn", icon: "🤖" },
    { name: "Manual Testing", icon: "🧪" },
    { name: "API Testing", icon: "🎯" },
    { name: "Git & GitHub", icon: "🐙" },
    { name: "Basic n8n Automation", icon: "⚡" },
    { name: "Figma", icon: "🖌️" },
    { name: "Excel Insights", icon: "📗" },
  ];

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center pt-24 pb-8 relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-mint-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 items-center w-full z-10 my-auto">
        {/* Left Column: Text & CTAs (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-7 z-20">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-navy-800/90 backdrop-blur-md border border-mint-400/40 text-mint-400 text-xs sm:text-sm font-medium shadow-[0_0_20px_rgba(100,230,180,0.2)] hover:border-mint-400 transition-all hover:scale-105 cursor-default">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-mint-400"></span>
            </span>
            {profileData.status}
          </div>

          {/* Name & Typing Header */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-heading text-slate-100 leading-[1.1] tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-400 via-cyan-300 to-indigo-400 bg-[length:200%_auto] animate-gradient">
              {profileData.name}
            </span>
            <span className="block text-slate-300 text-2xl sm:text-3xl md:text-4xl mt-3 font-semibold h-10 md:h-12 flex items-center">
              <span>{currentText}</span>
              <span className="animate-pulse text-mint-400 font-normal ml-0.5">|</span>
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed">
            {profileData.summary}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-2">
            <a href="#projects" className="btn-primary px-8 py-4 text-base sm:text-lg rounded-xl group shadow-lg shadow-mint-400/20">
              View Projects <ArrowRight size={20} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary px-8 py-4 text-base sm:text-lg rounded-xl">
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-2">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-slate-400 hover:text-mint-400 transition-all p-3.5 bg-navy-800/70 backdrop-blur-md rounded-xl border border-navy-border hover:border-mint-400/60 hover:shadow-[0_0_20px_rgba(100,230,180,0.25)] hover:-translate-y-1"
            >
              <GithubIcon size={22} />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-slate-400 hover:text-mint-400 transition-all p-3.5 bg-navy-800/70 backdrop-blur-md rounded-xl border border-navy-border hover:border-mint-400/60 hover:shadow-[0_0_20px_rgba(100,230,180,0.25)] hover:-translate-y-1"
            >
              <LinkedinIcon size={22} />
            </a>
          </div>
        </div>

        {/* Right Column: 3D Holographic Profile Showcase (5 Cols) */}
        <div className="lg:col-span-5 flex justify-center items-center relative py-6">
          {/* Orbiting Floating Badges (Neatly Outside Photo Area) */}
          <div className="absolute -top-3 right-0 sm:right-4 z-30 px-3.5 py-2 rounded-xl bg-navy-800/90 border border-mint-400/50 text-mint-400 text-xs font-mono font-medium shadow-[0_0_25px_rgba(100,230,180,0.25)] backdrop-blur-xl animate-float-slow flex items-center gap-2 hover:scale-105 transition-transform cursor-default">
            <Briefcase size={14} className="text-mint-400" />
            <span>SWE Trainee @ IZZKI</span>
          </div>

          <div className="absolute top-1/2 -left-4 sm:-left-8 z-30 px-3.5 py-2 rounded-xl bg-navy-800/90 border border-cyan-400/50 text-cyan-300 text-xs font-mono font-medium shadow-[0_0_25px_rgba(34,211,238,0.25)] backdrop-blur-xl animate-float-reverse flex items-center gap-2 hover:scale-105 transition-transform cursor-default">
            <Code2 size={14} className="text-cyan-400" />
            <span>Full-Stack & APIs</span>
          </div>

          <div className="absolute -bottom-3 right-2 sm:right-6 z-30 px-3.5 py-2 rounded-xl bg-navy-800/90 border border-indigo-400/50 text-indigo-300 text-xs font-mono font-medium shadow-[0_0_25px_rgba(129,140,248,0.25)] backdrop-blur-xl animate-float-delayed flex items-center gap-2 hover:scale-105 transition-transform cursor-default">
            <GraduationCap size={15} className="text-indigo-400" />
            <span>Wadhwani Career Buddy</span>
          </div>

          {/* Interactive 3D Card Container */}
          <div
            ref={photoCardRef}
            onMouseMove={handlePhotoMouseMove}
            onMouseLeave={handlePhotoMouseLeave}
            className="relative cursor-pointer transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Animated Gradient Border Beam */}
            <div className="relative p-[3px] rounded-3xl bg-gradient-to-tr from-mint-400 via-cyan-400 to-indigo-500 shadow-[0_0_50px_rgba(100,230,180,0.25)] hover:shadow-[0_0_70px_rgba(100,230,180,0.4)] transition-shadow duration-500">
              {/* Photo Wrapper */}
              <div className="w-[280px] sm:w-[320px] md:w-[340px] h-[370px] sm:h-[410px] md:h-[430px] rounded-[22px] overflow-hidden bg-navy-900 relative">
                {profileData.image ? (
                  <img
                    src={profileData.image}
                    alt={profileData.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-navy-800 text-mint-400">
                    <Sparkles size={48} />
                  </div>
                )}

                {/* Subtle Inner Gradient Shade at Bottom to give Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent pointer-events-none" />

                {/* Bottom Profile Name Card inside photo */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-navy-900/80 backdrop-blur-md border border-navy-border/80 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                      <span>{profileData.name}</span>
                      <Sparkles size={12} className="text-mint-400" />
                    </div>
                    <div className="text-xs text-mint-400 font-mono">B.E. CSE • 2026 Batch</div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-mint-400 shadow-[0_0_8px_rgba(100,230,180,0.8)] animate-pulse" />
                </div>
              </div>
            </div>

            {/* Subtle Reflection Glare */}
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none opacity-30 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${tilt.rotateY * 10 + 50}% ${-tilt.rotateX * 10 + 50}%, rgba(255,255,255,0.4), transparent 60%)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Double-Row Infinite Tech Stack Marquee (Endlessly Moving Ticker Right to Left) */}
      <div className="w-full mt-14 pt-6 border-t border-navy-border/40 relative z-20 overflow-hidden flex flex-col gap-3.5">
        {/* Left & Right Smooth Edge Fade Masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-36 z-30 bg-gradient-to-r from-navy-900 via-navy-900/80 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-36 z-30 bg-gradient-to-l from-navy-900 via-navy-900/80 to-transparent" />

        {/* Row 1: All Skills Moving Right to Left */}
        <div className="overflow-hidden w-full">
          <div className="skills-track-fast gap-3 sm:gap-4 items-center">
            {[...row1Skills, ...row1Skills].map((tech, idx) => (
              <div
                key={`row1-${idx}`}
                className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-navy-800/80 backdrop-blur-md border border-navy-border/80 text-slate-300 text-xs sm:text-sm font-mono whitespace-nowrap hover:border-mint-400/80 hover:text-mint-300 hover:bg-mint-400/10 hover:shadow-[0_0_20px_rgba(100,230,180,0.25)] hover:scale-105 transition-all duration-200 cursor-default"
              >
                <span className="text-sm">{tech.icon}</span>
                <span className="font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: All Skills Also Moving Right to Left */}
        <div className="overflow-hidden w-full">
          <div className="skills-track-medium gap-3 sm:gap-4 items-center">
            {[...row2Skills, ...row2Skills].map((tech, idx) => (
              <div
                key={`row2-${idx}`}
                className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-navy-800/80 backdrop-blur-md border border-navy-border/80 text-slate-300 text-xs sm:text-sm font-mono whitespace-nowrap hover:border-cyan-400/80 hover:text-cyan-300 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:scale-105 transition-all duration-200 cursor-default"
              >
                <span className="text-sm">{tech.icon}</span>
                <span className="font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
