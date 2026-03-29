'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface Project {
  id: number
  title: string
  description: string
  shortDescription: string
  images: string[]
  techStack: string[]
  fullDescription: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'SakayMigo',
    shortDescription: 'Ride-hailing UI/UX prototype designed in Figma',
    description: 'Ride-hailing UI/UX Prototype',
    images: ['/projects/sakaymigo-1.png', '/projects/sakaymigo-2.png', '/projects/sakaymigo-3.png'],
    techStack: ['Figma', 'UI/UX Design'],
    fullDescription: 'A comprehensive ride-hailing platform UI/UX prototype designed in Figma, showcasing modern design principles and user-centered interfaces for seamless transportation management.',
  },
  {
    id: 2,
    title: 'Salig (Capstone)',
    shortDescription: 'Blockchain-enabled cash flow monitoring system for SMEs',
    description: 'Blockchain Cash Flow Monitoring',
    images: ['/projects/salig-dashboard.png', '/projects/salig-login.png', '/projects/salig-audit.png'],
    techStack: ['Blockchain', 'Web Development', 'Financial Systems'],
    fullDescription: 'An innovative blockchain-based system designed to help small and medium enterprises monitor their cash flow transparently and securely, with audit trails and real-time tracking capabilities.',
  },
  {
    id: 3,
    title: 'MMCM CCIS Landing Page',
    shortDescription: 'Responsive academic website for computing school',
    description: 'Academic Landing Page',
    images: ['/projects/ccis-1.png', '/projects/ccis-2.png'],
    techStack: ['Web Design', 'Responsive Design', 'HTML/CSS'],
    fullDescription: 'A modern, responsive landing page for an academic institution, featuring clean design, easy navigation, and comprehensive information architecture.',
  },
  {
    id: 4,
    title: 'Bakery Management System',
    shortDescription: 'Multi-branch inventory and sales system for DDD Food Corp',
    description: 'Bakery Management & Inventory',
    images: ['/projects/bakery-1.png', '/projects/bakery-2.png'],
    techStack: ['Database Design', 'System Development', 'Inventory Management'],
    fullDescription: 'A comprehensive management system designed to handle inventory, sales, and operations across multiple bakery branches, with real-time tracking and reporting capabilities.',
  },
  {
    id: 5,
    title: 'Surf\'s Up Resort System',
    shortDescription: 'Desktop booking system developed in Visual Studio',
    description: 'Resort Booking System',
    images: ['/projects/resort-1.png', '/projects/resort-2.png'],
    techStack: ['Visual Studio', 'Desktop Application', 'C#'],
    fullDescription: 'A desktop-based resort booking and management system with comprehensive reservation management, guest tracking, and operational features.',
  },
]

interface ProjectsProps {
  selectedProject: number | null
  setSelectedProject: (id: number | null) => void
}

export default function ProjectsSection({ selectedProject, setSelectedProject }: ProjectsProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const selected = selectedProject ? projects.find(p => p.id === selectedProject) : null

  const handleNextImage = () => {
    if (selected) {
      setCurrentImageIndex((prev) => (prev + 1) % selected.images.length)
    }
  }

  const handlePrevImage = () => {
    if (selected) {
      setCurrentImageIndex((prev) => (prev - 1 + selected.images.length) % selected.images.length)
    }
  }

  return (
    <section id="projects" className="w-full bg-background py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <div className="space-y-4">
            <motion.h2
              className="text-3xl font-bold sm:text-4xl md:text-5xl text-balance"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Featured Projects
            </motion.h2>
            <motion.div
              className="h-1 w-20 rounded-full bg-primary"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </div>

          <motion.div
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <Card
                  className="group h-full overflow-hidden border-border/50 bg-card hover:border-primary/20 hover:shadow-lg transition-all cursor-pointer"
                  onClick={() => {
                    setSelectedProject(project.id)
                    setCurrentImageIndex(0)
                  }}
                >
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <img 
                    src={project.images[0]}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-foreground/60">
                      {project.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.techStack.slice(0, 2).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-foreground/40">Click to view details</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-background p-6 sm:p-8"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                  {selected.title}
                </h2>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg p-2 hover:bg-muted transition-colors"
                  aria-label="Close modal"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Image Gallery */}
              <div className="mb-6 space-y-4">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-muted">
                  {selected.images[currentImageIndex] ? (
                    <img
                      src={selected.images[currentImageIndex]}
                      alt={`${selected.title} screenshot ${currentImageIndex + 1}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-foreground/30">
                      <p className="text-sm">Project Screenshot {currentImageIndex + 1}</p>
                    </div>
                  )}
                </div>

                {selected.images.length > 1 && (
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={handlePrevImage}
                      className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
                    >
                      ← Previous
                    </button>
                    <span className="text-xs text-foreground/60">
                      {currentImageIndex + 1} of {selected.images.length}
                    </span>
                    <button
                      onClick={handleNextImage}
                      className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="space-y-4">
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-foreground/60 uppercase tracking-wide">
                    Description
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {selected.fullDescription}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-semibold text-foreground/60 uppercase tracking-wide">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selected.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-primary/15 px-3 py-1 text-sm font-medium text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
