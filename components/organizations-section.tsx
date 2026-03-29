'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'

const organizations = [
  {
    role: 'President',
    organization: 'Information Systems Student Association',
    logo: '/orgs/issa.png',
  },
  {
    role: 'IS President',
    organization: 'Computing Students Society',
    logo: '/orgs/css.png',
  },
  {
    role: 'Secretariat Committee',
    organization: 'Association of Proactive Innovators',
    logo: '/orgs/api.png',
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
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export default function OrganizationsSection() {
  return (
    <section id="organizations" className="w-full bg-background py-20 md:py-32">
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
              Leadership & Organizations
            </motion.h2>

            <motion.div
              className="h-1 w-20 rounded-full bg-primary"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </div>

          {/* GRID */}
          <motion.div
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {organizations.map((org) => (
              <motion.div key={org.organization} variants={item}>
                <Card className="group h-full border-border/50 bg-gradient-to-br from-primary/5 to-secondary/5 p-6 hover:border-primary/20 hover:shadow-md transition-all">

                  <div className="flex flex-col items-center text-center space-y-4">

                    {/* LOGO (UPDATED ONLY THIS PART 🔥) */}
                    <div className="h-32 w-32 rounded-full overflow-hidden bg-white p-3 shadow-md">
                      <img
                        src={org.logo}
                        alt={org.organization}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    {/* ROLE */}
                    <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wide">
                      {org.role}
                    </span>

                    {/* ORGANIZATION NAME */}
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {org.organization}
                    </h3>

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