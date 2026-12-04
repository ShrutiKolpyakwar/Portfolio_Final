import { useEffect } from 'react';
import { projectDetailsData, type DetailedProject } from '../../data/projectDetails';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

interface ProjectDetailProps {
  projectId: string;
  onBack: () => void;
}

export function ProjectDetail({ projectId, onBack }: ProjectDetailProps) {
  const project: DetailedProject | undefined = projectDetailsData[projectId];

  // Smooth scroll to top when page opens
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [projectId]);

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <h2 className="text-2xl font-bold text-slate-100 mb-4 font-heading">Project Not Found</h2>
        <p className="text-slate-400 mb-6">The requested case study could not be loaded.</p>
        <button
          onClick={onBack}
          className="btn-primary inline-flex items-center gap-2"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 relative z-20">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Navigation: Back to Projects */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-navy-800/80 border border-navy-border/80 text-slate-300 hover:text-mint-400 hover:border-mint-400/50 hover:bg-navy-800 transition-all duration-200 text-sm font-medium shadow-sm hover:-translate-x-1"
          >
            <ArrowLeft size={18} className="transition-transform duration-200 group-hover:-translate-x-1 text-mint-400" />
            <span>Back to Projects</span>
          </button>

          {/* Quick links on top right if present */}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-navy-800/90 border border-navy-border hover:border-mint-400/60 text-slate-300 hover:text-mint-400 text-xs font-mono transition-all duration-200"
            >
              <GithubIcon size={15} />
              <span>GitHub Repo</span>
              <ExternalLink size={12} />
            </a>
          )}
        </div>

        {/* Header Section */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-800/90 border border-mint-400/30 text-mint-400 text-xs font-mono font-medium mb-4 shadow-[0_0_12px_rgba(100,230,180,0.12)]">
            <Sparkles size={13} />
            <span>{project.category}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-slate-100 tracking-tight leading-tight mb-4">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 leading-relaxed font-normal max-w-3xl">
            {project.subtitle}
          </p>

          {/* Action Links Bar (GitHub / Live Demo) */}
          {(project.github || project.live) && (
            <div className="flex flex-wrap items-center gap-3 mt-6">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-navy-800 border border-mint-400/40 text-slate-100 hover:text-mint-400 hover:border-mint-400 hover:bg-mint-400/10 transition-all duration-200 text-sm font-medium shadow-md shadow-mint-400/5 group"
                >
                  <GithubIcon size={18} />
                  <span>View GitHub Repository</span>
                  <ExternalLink size={14} className="text-mint-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium"
                >
                  <ExternalLink size={16} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          )}

          {/* Quick Meta Row */}
          <div className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-navy-border/60 text-sm">
            <div className="flex items-center gap-2 text-slate-300">
              <Briefcase size={16} className="text-mint-400" />
              <span className="text-slate-400">Role:</span>
              <span className="font-medium text-slate-100">{project.role}</span>
            </div>
            {project.company && (
              <div className="flex items-center gap-2 text-slate-300">
                <span className="text-slate-400">Organization / Type:</span>
                <span className="font-medium text-slate-100">{project.company}</span>
              </div>
            )}
          </div>
        </header>

        {/* Main Content Layout */}
        <div className="space-y-10">
          {/* Confidentiality Notice (if applicable for confidential company projects) */}
          {project.confidentialNotice && (
            <div className="p-4 sm:p-5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200/90 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
              <ShieldAlert size={18} className="text-amber-400 shrink-0 mt-0.5" />
              <span>{project.confidentialNotice}</span>
            </div>
          )}

          {/* Section: Project Overview */}
          <section className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-navy-border/60">
              <div className="p-2 rounded-lg bg-navy-800 text-mint-400">
                <Layers size={20} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-100">
                Project Overview
              </h2>
            </div>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {project.overview}
            </p>
          </section>

          {/* Section: Technologies Used */}
          <section className="glass-card p-6 sm:p-8 rounded-2xl">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-navy-border/60">
              <div className="p-2 rounded-lg bg-navy-800 text-cyan-400">
                <Cpu size={20} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-100">
                Technologies & Domains Used
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-xl bg-navy-800/90 border border-navy-border/80 text-slate-200 text-xs sm:text-sm font-mono hover:border-mint-400/50 hover:text-mint-300 hover:bg-mint-400/10 transition-all duration-200 cursor-default shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Section: Key Contributions */}
          <section className="glass-card p-6 sm:p-8 rounded-2xl">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-navy-border/60">
              <div className="p-2 rounded-lg bg-navy-800 text-indigo-400">
                <Terminal size={20} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-100">
                Key Contributions
              </h2>
            </div>
            <ul className="space-y-4">
              {project.keyContributions.map((contrib, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-slate-300 text-sm sm:text-base leading-relaxed">
                  <CheckCircle2 size={18} className="text-mint-400 shrink-0 mt-1" />
                  <span>{contrib}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section: Features Developed */}
          <section className="glass-card p-6 sm:p-8 rounded-2xl">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-navy-border/60">
              <div className="p-2 rounded-lg bg-navy-800 text-mint-400">
                <Sparkles size={20} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-100">
                Features Developed & Delivered
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {project.featuresDeveloped.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-navy-800/60 border border-navy-border/70 hover:border-mint-400/40 hover:bg-navy-800/90 transition-all duration-300 flex flex-col justify-between"
                >
                  <h3 className="text-base sm:text-lg font-bold font-heading text-slate-100 mb-2.5 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-mint-400" />
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Back Button & GitHub CTA */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onBack}
              className="btn-primary px-8 py-3.5 text-sm sm:text-base inline-flex items-center gap-2 shadow-lg shadow-mint-400/20"
            >
              <ArrowLeft size={18} />
              <span>Back to All Projects</span>
            </button>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-navy-800 border border-navy-border hover:border-mint-400 text-slate-200 hover:text-mint-400 transition-all duration-200 text-sm sm:text-base font-medium shadow-md"
              >
                <GithubIcon size={18} />
                <span>View on GitHub</span>
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
