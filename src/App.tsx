import { useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { About } from './components/about/About';
import { Experience } from './components/experience/Experience';
import { Projects } from './components/projects/Projects';
import { ProjectDetail } from './components/projects/ProjectDetail';
import { Skills } from './components/skills/Skills';
import { Education } from './components/education/Education';
import { Certifications } from './components/education/Certifications';
import { Contact } from './components/contact/Contact';
import { InteractiveBackground } from './components/ui/InteractiveBackground';
import { CustomCursor } from './components/ui/CustomCursor';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen to hash changes for deep linking (e.g. #project/teesha-diamond)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const id = hash.replace('#project/', '');
        setSelectedProjectId(id);
      } else {
        setSelectedProjectId(null);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Intersection observer for smooth scroll reveals when on main page
  useEffect(() => {
    if (selectedProjectId) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selectedProjectId]);

  const handleOpenProject = (id: string) => {
    window.location.hash = `project/${id}`;
    setSelectedProjectId(id);
  };

  const handleBackToProjects = () => {
    window.location.hash = 'projects';
    setSelectedProjectId(null);
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
  };

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-mint-400/30 selection:text-mint-300">
      {/* Top Reading / Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[100] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-mint-400 via-cyan-400 to-indigo-400 shadow-[0_0_12px_rgba(100,230,180,0.8)] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <CustomCursor />
      <InteractiveBackground />

      <Navbar />

      <main className="flex-grow relative z-10">
        {selectedProjectId ? (
          <ProjectDetail
            projectId={selectedProjectId}
            onBack={handleBackToProjects}
          />
        ) : (
          <>
            <Hero />
            <div className="reveal"><About /></div>
            <div className="reveal"><Experience /></div>
            <div className="reveal"><Projects onSelectProject={handleOpenProject} /></div>
            <div className="reveal"><Skills /></div>
            <div className="reveal"><Education /></div>
            <div className="reveal"><Certifications /></div>
            <div className="reveal"><Contact /></div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
