'use client'

import { motion } from 'framer-motion'

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-background py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-12"
        >

          {/* HEADER */}
          <div className="space-y-4">
            <motion.h2
              className="text-3xl font-bold sm:text-4xl md:text-5xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              About Me
            </motion.h2>

            <motion.div
              className="h-1 w-20 rounded-full bg-primary"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </div>

          {/* CONTENT */}
          <div className="grid gap-12 md:grid-cols-2 items-start">
            
            {/* PROFILE IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-2xl overflow-hidden bg-muted"
            >
              <img
                src="/profile.png"
                alt="Shanica Diaz"
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* TEXT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >

              {/* ABOUT */}
              <p className="text-lg text-foreground/70 leading-relaxed">
                <h3 className="text-xl font-semibold text-foreground">
                  Hello, you can call me Shan!
                </h3>
                I&apos;m a fourth-year Information Systems student dedicated to developing systems that address real-world challenges and enhance operational efficiency.
              </p>
              
              <p className="text-base text-foreground/60 leading-relaxed">
                With a strong foundation in programming, cloud computing, and system design, I combine technical expertise with creative problem-solving to deliver innovative solutions. My journey has taken me through various domains including blockchain technology, web design, and enterprise systems.
              </p>

              <p className="text-base text-foreground/60 leading-relaxed">
                I&apos;m particularly interested in leveraging technology to create scalable, efficient solutions that make a tangible impact. Beyond coding, I&apos;m passionate about collaborating with cross-functional teams, and staying at the cutting edge of technology trends.
              </p>

              {/* EDUCATION 🔥 */}
              <div className="pt-6 space-y-5">
                
                <h3 className="text-xl font-semibold text-foreground">
                  Education
                </h3>

                {/* MMCM */}
                <div className="space-y-1">
                  <p className="font-semibold text-foreground">
                    Mapúa Malayan Colleges Mindanao
                  </p>
                  <p className="text-sm text-foreground/60">
                    Davao City, Philippines
                  </p>
                  <p className="text-sm text-foreground/70">
                    Bachelor of Science in Information Systems — 
                    <span className="font-medium"> Expected September 2026</span>
                  </p>
                  <p className="text-sm text-foreground/60">
                    Consistent Dean’s Lister
                  </p>
                </div>

                {/* AMA */}
                <div className="space-y-1">
                  <p className="font-semibold text-foreground">
                    AMA Computer College - Dumaguete City
                  </p>
                  <p className="text-sm text-foreground/60">
                    Dumaguete City, Negros Oriental, Philippines
                  </p>
                  <p className="text-sm text-foreground/70">
                    Senior High School — 
                    <span className="font-medium"> June 2022</span>
                  </p>
                  <p className="text-sm text-foreground/60">
                    Batch Salutatorian
                  </p>
                </div>

              </div>

            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}