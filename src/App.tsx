import { useEffect, useState } from 'react';
import { ImpossibleSpaceCanvas } from './components/canvas/ImpossibleSpaceCanvas';
import { FallbackCanvas } from './components/canvas/FallbackCanvas';
import { IntroLoader } from './components/ui/IntroLoader';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/ui/Navbar';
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
import type { ChamberId, CuratedProject } from './types/portfolio';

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

  // Scroll-driven Origami Fold & global scroll progress
  useEffect(() => {
    const onScroll = () => {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollRatio(Math.min(1, Math.max(0, window.scrollY / docHeight)));

      const foldEl = document.getElementById('fold');
      if (foldEl) {
        const rect = foldEl.getBoundingClientRect();
        const vh = window.innerHeight;
        // Map fold section transit [top at vh -> top at -0.2*vh] to [0..1]
        const raw = (vh - rect.top) / (vh * 1.15);
        setScrollFold(Math.min(1, Math.max(0, raw)));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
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
        { threshold: 0.28 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Subtle Easter Egg: Shift + I or typing "impossible" toggles Blueprint Wireframe Mode
  useEffect(() => {
    let buffer = '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key.toLowerCase() === 'i') {
        setBlueprintMode((prev) => !prev);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return;
      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-10);
        if (buffer === 'impossible') {
          setBlueprintMode((prev) => !prev);
          buffer = '';
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const effectiveFold = manualFold !== null ? manualFold : scrollFold;

  const handleExploreWork = () => {
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div
      className={`relative min-h-screen w-full bg-void text-ivory selection:bg-portal/40 selection:text-white ${
        blueprintMode ? 'blueprint-mode' : ''
      }`}
    >
      {!introDone && (
        <IntroLoader onComplete={() => setIntroDone(true)} reducedMotion={reducedMotion} />
      )}

      <div className="stone-noise-overlay" aria-hidden="true" />
      <div className="fixed inset-0 cinematic-vignette z-10 pointer-events-none" aria-hidden="true" />

      <CustomCursor />

      {hasWebGL && !reducedMotion ? (
        <ImpossibleSpaceCanvas
          currentChamber={currentChamber}
          foldProgress={effectiveFold}
          scrollRatio={scrollRatio}
          blueprintMode={blueprintMode}
          reducedMotion={reducedMotion}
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

      {blueprintMode && (
        <div className="fixed bottom-4 left-4 z-50 px-3 py-1.5 rounded arch-glass border border-ether/60 font-mono text-[10px] text-ether-muted tracking-widest">
          ESCHER BLUEPRINT MODE ACTIVE · PRESS SHIFT+I TO EXIT
        </div>
      )}

      <main className="relative z-20 w-full flex flex-col">
        <HeroSection onExploreWork={handleExploreWork} reducedMotion={reducedMotion} />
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
      />
    </div>
  );
}

export default App;
