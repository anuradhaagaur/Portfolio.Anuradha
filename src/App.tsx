import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ImpossibleSpaceCanvas } from './components/canvas/ImpossibleSpaceCanvas';
import { CelestialCore } from './components/canvas/CelestialCore';
import { FallbackCanvas } from './components/canvas/FallbackCanvas';
import { IntroLoader } from './components/ui/IntroLoader';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/ui/Navbar';
import { SolarNavigatorHUD } from './components/ui/SolarNavigatorHUD';
import { HeroSection } from './components/ui/HeroSection';
import { AboutSection } from './components/ui/AboutSection';
import { FoldingSection } from './components/ui/FoldingSection';
import { ProjectsSection } from './components/ui/ProjectsSection';
import { ProjectChamberOverlay } from './components/ui/ProjectChamberOverlay';
import { GitHubSyncSection } from './components/ui/GitHubSyncSection';
import { OpenSourceSection } from './components/ui/OpenSourceSection';
import { SkillsSection } from './components/ui/SkillsSection';
import { AchievementsSection } from './components/ui/AchievementsSection';
import { EducationSection } from './components/ui/EducationSection';
import { BeyondCodeSection } from './components/ui/BeyondCodeSection';
import { ContactSection } from './components/ui/ContactSection';
import { CURATED_PROJECTS } from './data/curatedProjects';
import type { ChamberId, CuratedProject } from './types/portfolio';

gsap.registerPlugin(ScrollTrigger);

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

const ALL_CHAMBERS: ChamberId[] = [
  'hero',
  'about',
  'fold',
  'projects',
  'github-sync',
  'opensource',
  'skills',
  'achievements',
  'education',
  'beyond',
  'contact',
];

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [currentChamber, setCurrentChamber] = useState<ChamberId>('hero');
  const [selectedProject, setSelectedProject] = useState<CuratedProject | null>(null);
  const [manualFold, setManualFold] = useState<number | null>(null);
  const [scrollFold, setScrollFold] = useState<number>(0);
  const [scrollRatio, setScrollRatio] = useState<number>(0);
  const [explorerMode, setExplorerMode] = useState<boolean>(false);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [blueprintMode, setBlueprintMode] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    return (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    setHasWebGL(detectWebGL());
  }, []);

  // Smooth scrolling with Lenis + GSAP ScrollTrigger sync
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  // GSAP ScrollTrigger + global scroll progress
  useEffect(() => {
    const onScroll = () => {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollRatio(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const trigger = ScrollTrigger.create({
      trigger: '#fold',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        setScrollFold(self.progress);
      },
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      trigger.kill();
    };
  }, []);

  // Active Chamber Observer
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ALL_CHAMBERS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setCurrentChamber(id);
            }
          });
        },
        { threshold: 0.25 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Easter Egg: Shift + I or typing "cinema" / "impossible" toggles Wireframe Slate
  useEffect(() => {
    let buffer = '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && explorerMode) {
        setExplorerMode(false);
        return;
      }
      if (e.shiftKey && e.key.toLowerCase() === 'i') {
        setBlueprintMode((prev) => !prev);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return;
      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-10);
        if (buffer.endsWith('impossible') || buffer.endsWith('cinema')) {
          setBlueprintMode((prev) => !prev);
          buffer = '';
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [explorerMode]);

  const effectiveFold = manualFold !== null ? manualFold : scrollFold;

  const handleExploreWork = () => {
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleSelectPlanetTarget = (targetSection: ChamberId, projectId?: string) => {
    setExplorerMode(false);
    const el = document.getElementById(targetSection);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
    if (projectId) {
      const match = CURATED_PROJECTS.find((p) => p.id === projectId);
      if (match) {
        setTimeout(() => setSelectedProject(match), 420);
      }
    }
  };

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const idx = CURATED_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % CURATED_PROJECTS.length
        : (idx - 1 + CURATED_PROJECTS.length) % CURATED_PROJECTS.length;
    setSelectedProject(CURATED_PROJECTS[nextIdx]);
  };

  return (
    <div
      className={`relative min-h-screen w-full bg-[#060913] text-[#F4F0E8] selection:bg-[#C8B89A]/30 selection:text-[#F4F0E8] ${
        blueprintMode ? 'blueprint-mode' : ''
      }`}
    >
      {!introDone && (
        <IntroLoader onComplete={() => setIntroDone(true)} reducedMotion={reducedMotion} />
      )}

      <div className="stone-noise-overlay" aria-hidden="true" />
      <div className="fixed inset-0 cinematic-vignette z-10 pointer-events-none" aria-hidden="true" />

      <CustomCursor reducedMotion={reducedMotion} />

      {hasWebGL && !reducedMotion ? (
        <ImpossibleSpaceCanvas
          currentChamber={currentChamber}
          scrollRatio={scrollRatio}
          explorerMode={explorerMode}
          blueprintMode={blueprintMode}
          reducedMotion={reducedMotion}
          onSelectTarget={handleSelectPlanetTarget}
        />
      ) : (
        <FallbackCanvas />
      )}

      <Navbar
        currentChamber={currentChamber}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((v) => !v)}
        blueprintMode={blueprintMode}
        onToggleBlueprint={() => setBlueprintMode((v) => !v)}
      />

      <SolarNavigatorHUD
        explorerMode={explorerMode}
        onToggleExplorer={() => setExplorerMode((v) => !v)}
        onSelectPlanet={handleSelectPlanetTarget}
        reducedMotion={reducedMotion}
      />

      {!explorerMode && currentChamber !== 'hero' && (
        <CelestialCore
          variant="docked"
          currentChamber={currentChamber}
          hasWebGL={hasWebGL}
          reducedMotion={reducedMotion}
          onNavigateSection={(sectionId) => {
            const target = document.getElementById(sectionId);
            if (target) {
              target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
            }
          }}
        />
      )}

      {blueprintMode && (
        <div className="fixed bottom-4 left-4 z-50 px-3 py-1.5 rounded-sm bg-[#060913]/90 border border-[#C8B89A]/50 font-mono text-[10px] text-[#C8B89A] tracking-widest">
          ORBITAL WIREFRAME ACTIVE · PRESS SHIFT+I TO EXIT
        </div>
      )}

      <main
        className={`relative z-20 w-full flex flex-col transition-opacity duration-500 ${
          explorerMode ? 'opacity-0 pointer-events-none select-none' : 'opacity-100'
        }`}
      >
        <HeroSection
          onExploreWork={handleExploreWork}
          onOpenSolarExplorer={() => setExplorerMode(true)}
          introComplete={introDone}
          reducedMotion={reducedMotion}
          currentChamber={currentChamber}
          hasWebGL={hasWebGL}
          onNavigateSection={(sectionId) => {
            const target = document.getElementById(sectionId);
            if (target) {
              target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
            }
          }}
        />
        <AboutSection />
        <FoldingSection
          foldProgress={effectiveFold}
          onSetFoldProgress={(val) => setManualFold(val)}
        />
        <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />
        <GitHubSyncSection />
        <OpenSourceSection />
        <SkillsSection />
        <AchievementsSection />
        <EducationSection />
        <BeyondCodeSection />
        <ContactSection />
      </main>

      <ProjectChamberOverlay
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />
    </div>
  );
}

export default App;
