'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'

const skillCategories = [
  {
    category: 'Programming',
    skills: ['Java', 'Python', 'C++', 'C#', 'R'],
    color: 'from-primary/20 to-primary/5',
  },
  {
    category: 'Cloud',
    skills: ['AWS'],
    color: 'from-secondary/20 to-secondary/5',
  },
  {
    category: 'Database',
    skills: ['MySQL', 'MariaDB', 'SQL Server'],
    color: 'from-primary/20 to-primary/5',
  },
  {
    category: 'Design',
    skills: ['Figma', 'Canva', 'Photoshop'],
    color: 'from-secondary/20 to-secondary/5',
  },
  {
    category: 'Tools',
    skills: ['Google Workspace', 'Microsoft Office'],
    color: 'from-primary/20 to-primary/5',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full bg-muted/30 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-14"
        >

          {/* HEADER */}
          <div className="space-y-5">
            <motion.h2
              className="text-4xl font-bold sm:text-5xl md:text-6xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Skills & Expertise
            </motion.h2>

            <motion.div
              className="h-1.5 w-24 rounded-full bg-primary"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </div>

          {/* GRID */}
          <motion.div
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {skillCategories.map((category) => (
              <motion.div key={category.category} variants={item}>
                
                <Card className={`h-full min-h-[180px] bg-gradient-to-br ${category.color} border-border/50 p-8 hover:border-primary/30 transition-all hover:shadow-xl cursor-pointer`}>

                  {/* CATEGORY */}
                  <h3 className="mb-5 text-xl font-semibold text-foreground">
                    {category.category}
                  </h3>

                  {/* SKILLS */}
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-primary/15 px-4 py-1.5 text-sm font-medium text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </Card>

              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}