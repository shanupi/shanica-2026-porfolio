'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Mail, Phone, Linkedin, Github, Heart } from 'lucide-react'

const socialLinks = [
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:shanicadiaz16@gmail.com',
    value: 'shanicadiaz16@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    href: 'tel:+639276413260',
    value: '+63 927 641 3260',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shanica-diaz-28b131292/',
    value: 'shanicadiaz',
  },
]

export default function ContactSection() {
  return (
    <section id="contact" className="w-full bg-muted/30 py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <div className="text-center space-y-4">
            <motion.h2
              className="text-3xl font-bold sm:text-4xl md:text-5xl text-balance"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Let&apos;s Connect
            </motion.h2>
            <motion.p
              className="mx-auto max-w-2xl text-lg text-foreground/60"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              I&apos;m always open to new opportunities, interesting projects, and collaborations. Feel free to reach out!
            </motion.p>
            <motion.div
              className="h-1 w-20 rounded-full bg-primary mx-auto"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            />
          </div>

          <motion.div
            className="grid gap-6 md:grid-cols-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="group"
                >
                  <Card className="h-full border-border/50 bg-background p-6 hover:border-primary/20 hover:shadow-lg transition-all">
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className="rounded-lg bg-primary/10 p-3 group-hover:bg-primary/15 transition-colors">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground/60 uppercase tracking-wide">
                          {link.label}
                        </p>
                        <p className="mt-1 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                          {link.value}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.a>
              )
            })}
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90"
              asChild
            >
              <a href="mailto:shanicadiaz16@gmail.com">
                Send me an Email
              </a>
            </Button>
          </motion.div>

          <motion.div
            className="text-center text-sm text-foreground/40 space-y-1"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <p>Made with <Heart className="inline h-4 w-4 text-primary" /> by Shanica</p>
            <p>&copy; 2026. All rights reserved.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
