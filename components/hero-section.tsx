'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  const handleScroll = (id: string) => {
    const element = document.querySelector(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden bg-background pt-20 md:pt-32">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[70vh] place-items-center">
          <motion.div
            className="w-full space-y-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <h1 className="text-5xl font-bold text-balance leading-tight text-foreground sm:text-6xl md:text-7xl">
                Shanica B. Diaz
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <p className="text-lg text-foreground/60 sm:text-xl md:text-2xl text-balance">
                Driving innovation through technology, data, and smart project execution.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col gap-4 sm:flex-row justify-center pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <Button
                size="lg"
                onClick={() => handleScroll('#projects')}
                className="group bg-primary hover:bg-primary/90"
              >
                View Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => handleScroll('#contact')}
              >
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              className="pt-8 text-sm text-foreground/40"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              ↓ Scroll to explore
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
