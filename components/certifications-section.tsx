'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'

const certifications = [
  {
    title: 'AWS Certified AI Practitioner',
    image: '/certs/aws-ai.png',
  },
  {
    title: 'AWS Academy Cloud Architecting',
    image: '/certs/aws-architecting.png',
  },
  {
    title: 'AWS Academy Cloud Foundations',
    image: '/certs/aws-foundations.png',
  },
  {
    title: 'AWS Academy Cloud Developing',
    image: '/certs/aws-developing.png',
  },
  {
  title: 'Microsoft Excel Specialist',
  image: '/certs/excel-specialist.png',
  },
  {
    title: 'IBM Business Analysis',
    image: '/certs/ibm.png',
  },
  {
    title: 'Systems Auditing & Assurance',
    image: '/certs/hkust.png',
  },
  {
    title: 'Project Management: Beyond Planning',
    image: '/certs/pm1.png',
  },
  {
    title: 'Project Management: Life Cycle',
    image: '/certs/pm2.png',
  },
  {
    title: 'Leading with Innovation in the Age of AI',
    image: '/certs/linkedin-ai.png',
  },
  {
    title: 'Advanced Python',
    image: '/certs/python-advanced.png',
  },
  {
    title: 'Java Data Structures',
    image: '/certs/java-ds.png',
  },
  {
    title: 'Programming Foundations: Data Structures',
    image: '/certs/data-structures.png',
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
    transition: { duration: 0.5 },
  },
}

export default function CertificationsSection() {
  return (
    <section id="certifications" className="w-full bg-muted/30 py-20 md:py-32">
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
              Credentials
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
            {certifications.map((cert) => (
              <motion.div key={cert.title} variants={item}>
                <Card className="overflow-hidden border-border/50 hover:shadow-lg transition-all group cursor-pointer">

                  {/* IMAGE */}
                  <div className="relative aspect-video bg-muted overflow-hidden">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* TITLE */}
                  <div className="p-4">
                    <p className="text-sm font-medium text-foreground text-center">
                      {cert.title}
                    </p>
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