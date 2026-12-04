import { useState } from 'react';
import { Container } from '../layout/Container';
import { projectsData } from '../../data/projects';
import { projectDetailsData } from '../../data/projectDetails';
import { Folder, Layers, Link2, LineChart, ExternalLink, Palette, X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import type { Project } from '../../types';

interface ProjectsProps {
  onSelectProject?: (projectId: string) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState('All');
  const [activeModalGallery, setActiveModalGallery] = useState<{
    images: string[];
    title: string;
    currentIndex: number;
  } | null>(null);

  const openProjectGallery = (project: Project) => {
    const galleryImages =
      project.images && project.images.length > 0
        ? project.images
        : project.image
          ? [project.image]
          : [];
    if (galleryImages.length > 0) {
      setActiveModalGallery({
        images: galleryImages,
        title: project.title,
        currentIndex: 0
      });
    }
  };

  const categories = ['All', 'UI/UX Design', 'Full-Stack', 'Data Analytics'];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'UI/UX Design': return <Palette size={26} />;
      case 'Full-Stack': return <Layers size={26} />;
      case 'Integrations': return <Link2 size={26} />;
      case 'Data Analytics': return <LineChart size={26} />;
      default: return <Folder size={26} />;
    }
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleProjectClick = (projectId: string) => {
    if (projectId in projectDetailsData && onSelectProject) {
      onSelectProject(projectId);
    }
  };

  const nonFigmaProjects = filteredProjects.filter(p => p.category !== 'UI/UX Design');
  const figmaProjects = filteredProjects.filter(p => p.category === 'UI/UX Design');

  const renderProjectCard = (project: Project) => {
    const isDetailedProject = project.id in projectDetailsData;

    return (
      <div 
        key={project.id} 
        onMouseMove={handleCardMouseMove}
        onClick={() => isDetailedProject && handleProjectClick(project.id)}
        className={`glass-card relative flex flex-col h-full group border border-navy-border hover:border-mint-400/50 hover:shadow-2xl hover:shadow-mint-400/10 transition-all duration-300 hover:-translate-y-2 overflow-hidden ${
          isDetailedProject ? 'cursor-pointer hover:border-mint-400/70' : ''
        }`}
      >
        {/* Dynamic Cursor Spotlight Radial Highlight */}
        <div 
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          style={{
            background: 'radial-gradient(400px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(100,230,180,0.14), transparent 80%)'
          }}
        />

        {/* Project Image Banner if available (Figma designs & mockups) */}
        {project.image && (
          <div 
            onClick={(e) => {
              e.stopPropagation();
              openProjectGallery(project);
            }}
            className="relative h-48 sm:h-52 w-full overflow-hidden bg-navy-900 border-b border-navy-border/70 cursor-pointer group/img"
          >
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
            />
            {project.images && project.images.length > 1 && (
              <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-navy-900/85 border border-mint-400/50 text-mint-300 text-[11px] font-mono backdrop-blur-sm">
                {project.images.length} Screens
              </span>
            )}
            <div className="absolute inset-0 bg-navy-900/30 group-hover/img:bg-navy-900/10 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity bg-navy-900/40 backdrop-blur-[2px]">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900/90 border border-mint-400 text-mint-400 text-xs font-mono font-medium shadow-lg">
                <ZoomIn size={14} /> {project.images && project.images.length > 1 ? `Click to View ${project.images.length} Screens` : 'Click to View Full Design'}
              </span>
            </div>
          </div>
        )}

        <div className="p-6 md:p-8 flex flex-col h-full relative z-20">
          <div className="flex justify-between items-start mb-5">
            <div className="p-3 bg-navy-800/90 rounded-xl text-mint-400 border border-navy-border/60 group-hover:border-mint-400/40 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(100,230,180,0.2)] transition-all duration-300">
              {getCategoryIcon(project.category)}
            </div>

            {/* Top Right Actions */}
            <div className="flex items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-navy-800/90 border border-navy-border hover:border-mint-400/60 text-slate-300 hover:text-mint-400 text-xs font-mono transition-all duration-200"
                  title="View GitHub Repository"
                >
                  <GithubIcon size={14} />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-mint-400/10 border border-mint-400/40 text-mint-300 hover:bg-mint-400/20 text-xs font-mono transition-all duration-200"
                  title="Live Demo"
                >
                  <ExternalLink size={13} />
                  <span className="hidden sm:inline">Live</span>
                </a>
              )}

              {isDetailedProject ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleProjectClick(project.id);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-800/90 border border-mint-400/40 text-mint-400 group-hover:bg-mint-400/15 group-hover:border-mint-400 text-xs font-mono transition-all duration-200"
                  title="Open Project Details"
                >
                  <span>{project.github ? 'Details' : 'Case Study'}</span>
                  <ExternalLink size={13} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              ) : project.image ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openProjectGallery(project);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-navy-800/80 border border-mint-400/30 text-mint-400 hover:bg-mint-400/15 text-xs font-mono transition-all"
                >
                  <span>{project.images && project.images.length > 1 ? `View UI (${project.images.length})` : 'View UI'}</span>
                  <ZoomIn size={12} />
                </button>
              ) : null}
            </div>
          </div>
          
          <h3 className={`text-xl font-bold font-heading text-slate-100 mb-2 inline-block project-title-hover ${
            isDetailedProject ? 'group-hover:text-mint-300' : ''
          }`}>
            {project.title}
          </h3>
          
          <div className="text-slate-300 text-sm mb-4 line-clamp-2">
            {project.context}
          </div>
          
          <div className="flex-grow">
            <div className="text-slate-300 text-sm mb-4">
              <span className="text-slate-100 font-medium">Contribution:</span> {project.contribution}
            </div>
          </div>

          {/* Project Details Pill Footer */}
          {isDetailedProject && (
            <div className="my-3 pt-3 border-t border-navy-border/50 flex items-center justify-between text-xs font-mono text-mint-400/90">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-mint-400 animate-pulse" />
                {project.github ? 'View Project Details' : 'Detailed Case Study'}
              </span>
              <span className="transition-transform duration-200 group-hover:translate-x-1 font-semibold">
                Read More →
              </span>
            </div>
          )}
          
          <ul className="flex flex-wrap gap-2 mt-auto font-mono text-xs pt-3 border-t border-navy-border/50">
            {project.tags.map(tag => (
              <li 
                key={tag} 
                className="px-2 py-0.5 rounded-md bg-navy-800/80 border border-navy-border text-indigo-300 text-[11px] group-hover:border-indigo-400/40 transition-colors"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  return (
    <Container id="projects" className="relative">
      {/* Subtle Dotted Background Pattern */}
      <div 
        className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiMzMzQxNTUiIGZpbGwtb3BhY2l0eT0iMC4yNCIvPjwvc3ZnPg==')] opacity-30 z-0 pointer-events-none" 
        style={{ maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)' }}
      />

      {/* Section Header */}
      <div className="flex items-baseline justify-between">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-slate-100 tracking-tight flex items-center gap-3">
          <Folder className="text-mint-400" size={32} />
          Projects & Designs
        </h2>
        <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium text-mint-400 bg-navy-800/80 border border-mint-400/30 shadow-[0_0_12px_rgba(100,230,180,0.1)] tracking-wider">
          03 / Projects
        </span>
      </div>

      {/* Sleek Theme Divider Line */}
      <div className="h-[1px] bg-gradient-to-r from-mint-400/40 via-navy-border to-transparent w-full mt-4 sm:mt-5 mb-8" />

      {/* Filter Categories with smooth transition */}
      <div className="flex flex-wrap gap-2 md:gap-3 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 border ${
              filter === cat 
                ? 'bg-mint-400/15 border-mint-400 text-mint-400 shadow-[0_0_18px_rgba(100,230,180,0.25)] -translate-y-0.5' 
                : 'bg-navy-800/40 border-navy-border text-slate-400 hover:text-slate-200 hover:border-slate-600 hover:bg-navy-800/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid with Interactive Spotlight Effect */}
      {nonFigmaProjects.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nonFigmaProjects.map(renderProjectCard)}
        </div>
      )}

      {/* Figma UI/UX Designs kept together on the bottom row */}
      {figmaProjects.length > 0 && (
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 ${nonFigmaProjects.length > 0 ? 'mt-6' : ''}`}>
          {figmaProjects.map(renderProjectCard)}
        </div>
      )}

      {/* High-Resolution Full-Screen Design Lightbox Modal */}
      {activeModalGallery && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-900/90 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setActiveModalGallery(null)}
        >
          <div 
            className="relative max-w-5xl w-full max-h-[90vh] bg-navy-800 rounded-2xl border border-mint-400/40 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-navy-border bg-navy-900/80">
              <div className="flex items-center gap-2.5">
                <Palette size={20} className="text-mint-400" />
                <h3 className="text-base sm:text-lg font-bold text-slate-100 font-heading">
                  {activeModalGallery.title}
                </h3>
                {activeModalGallery.images.length > 1 && (
                  <span className="ml-2 px-2.5 py-0.5 rounded-full bg-navy-800 border border-mint-400/30 text-mint-400 text-xs font-mono">
                    {activeModalGallery.currentIndex + 1} / {activeModalGallery.images.length}
                  </span>
                )}
              </div>
              <button
                onClick={() => setActiveModalGallery(null)}
                className="p-2 rounded-lg bg-navy-800 text-slate-400 hover:text-slate-100 hover:bg-navy-700 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Image View */}
            <div className="relative overflow-auto p-4 flex items-center justify-center bg-navy-950/60 flex-1 min-h-0">
              {activeModalGallery.images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveModalGallery(prev =>
                      prev
                        ? {
                            ...prev,
                            currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
                          }
                        : null
                    )
                  }
                  className="sticky left-2 z-10 p-2.5 rounded-full bg-navy-900/85 border border-mint-400/40 text-slate-200 hover:text-mint-400 hover:border-mint-400 transition-all shadow-lg"
                  aria-label="Previous screen"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <img 
                src={activeModalGallery.images[activeModalGallery.currentIndex]} 
                alt={`${activeModalGallery.title} - Screen ${activeModalGallery.currentIndex + 1}`}
                className="max-w-full max-h-[65vh] h-auto object-contain rounded-lg shadow-lg mx-auto"
              />

              {activeModalGallery.images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveModalGallery(prev =>
                      prev
                        ? {
                            ...prev,
                            currentIndex: (prev.currentIndex + 1) % prev.images.length
                          }
                        : null
                    )
                  }
                  className="sticky right-2 z-10 p-2.5 rounded-full bg-navy-900/85 border border-mint-400/40 text-slate-200 hover:text-mint-400 hover:border-mint-400 transition-all shadow-lg"
                  aria-label="Next screen"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            {/* Thumbnail Strip for Multi-Screen Designs */}
            {activeModalGallery.images.length > 1 && (
              <div className="flex items-center justify-center gap-3 p-3.5 border-t border-navy-border bg-navy-900/90 overflow-x-auto">
                {activeModalGallery.images.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() =>
                      setActiveModalGallery(prev =>
                        prev ? { ...prev, currentIndex: idx } : null
                      )
                    }
                    className={`relative h-14 w-24 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                      idx === activeModalGallery.currentIndex
                        ? 'border-mint-400 shadow-[0_0_12px_rgba(100,230,180,0.4)] scale-105'
                        : 'border-navy-border opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </Container>
  );
}
