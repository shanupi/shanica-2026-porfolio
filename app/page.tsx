'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import SkillsSection from '@/components/skills-section'
import ProjectsSection from '@/components/projects-section'
import CertificationsSection from '@/components/certifications-section'
import OrganizationsSection from '@/components/organizations-section'
import ContactSection from '@/components/contact-section'

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  return (
    <main className="w-full">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection selectedProject={selectedProject} setSelectedProject={setSelectedProject} />
      <CertificationsSection />
      <OrganizationsSection />
      <ContactSection />
    </main>
  )
}
