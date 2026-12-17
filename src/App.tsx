import { useState } from 'react';
import { AcademicsSkillsSection } from './components/AcademicsSkillsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ImpactPanel } from './components/ImpactPanel';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import type { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0B1228]">
      <Navbar />

      <main id="main-content">
        <Hero />
        <ImpactPanel />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AcademicsSkillsSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
