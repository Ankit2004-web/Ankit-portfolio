import { motion } from 'framer-motion'
import { Code2, Layers, Rocket, Target } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ProfileAvatar } from '@/components/common/ProfileAvatar'
import { GlowCard } from '@/components/common/SkillBar'
import { profile } from '@/data/profile'
import { staggerContainer, staggerItem } from '@/components/animations/variants'
import { cn } from '@/lib/utils'

const highlights = [
  {
    icon: Code2,
    title: 'Enterprise',
    description: 'WFIMS at Newmark: employees, attendance, leave, and reports in one platform.',
  },
  {
    icon: Layers,
    title: 'Product',
    description: 'Velune sends a private birthday as one link. No app and no account for the recipient.',
  },
  {
    icon: Target,
    title: 'Security',
    description: 'CipherLink stores every chat as ciphertext, with groups, photos, and voice notes.',
  },
  {
    icon: Rocket,
    title: 'Range',
    description: 'From .NET and Next.js to Python, plus an Arduino alarm that watches a driver’s blinks.',
  },
]

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          label="About Me"
          title={profile.about.heading}
          description={profile.about.subheading}
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto relative">
                <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/20 via-secondary/20 to-accent/20 blur-2xl" />
                <div className="relative glass rounded-3xl p-8 flex flex-col items-center justify-center h-full">
                  <ProfileAvatar size="lg" className="mb-6" />
                  <h3 className="text-2xl font-bold mb-2">{profile.site.name}</h3>
                  <p className="text-muted text-center">{profile.about.role}</p>
                  <p className="mt-2 text-sm font-medium text-primary">{profile.experience[0].period}</p>
                  <p className="text-sm text-muted mt-2">{profile.site.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {profile.about.paragraphs.map((paragraph, index) => (
              <motion.p key={index} variants={staggerItem} className="text-muted text-lg leading-relaxed">
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16"
        >
          {highlights.map((item, index) => (
            <motion.div key={item.title} variants={staggerItem}>
              <GlowCard className="h-full">
                <div
                  className={cn(
                    'mb-4 flex h-11 w-11 items-center justify-center rounded-xl',
                    ['bg-primary/15 text-primary', 'bg-secondary/15 text-secondary', 'bg-accent/15 text-accent', 'bg-primary/15 text-primary'][index],
                  )}
                >
                  <item.icon className="h-5 w-5" />
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
