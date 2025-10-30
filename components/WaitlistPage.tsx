'use client'

import { motion, useReducedMotion } from 'framer-motion'
import AmbientBackground from './graphics/AmbientBackground'
import EmailFormCard from './ui/EmailFormCard'

const featureHighlights = [
  {
    icon: '⚡',
    title: 'Real-time Intelligence',
    description: 'Instant insights during critical conversations',
  },
  {
    icon: '🎯',
    title: 'Strategic Insights',
    description: 'Data-driven recommendations for better outcomes',
  },
  {
    icon: '🤝',
    title: 'Negotiation Support',
    description: 'Tactical guidance when it matters most',
  },
]

const useCases = [
  { icon: '💼', label: 'Sales Negotiations' },
  { icon: '📊', label: 'Deal Structuring' },
  { icon: '💬', label: 'Strategic Conversations' },
]

const faqItems = [
  {
    question: 'When will ADVAI be available?',
    answer: "We're launching in limited cohorts. Early access members will be notified first.",
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We employ enterprise-grade encryption and strict data privacy protocols.',
  },
  {
    question: 'What makes ADVAI different?',
    answer: 'ADVAI is purpose-built for high-stakes business conversations, not generic AI assistance.',
  },
]

export default function WaitlistPage() {
  const prefersReducedMotion = useReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 0.61, 0.36, 1],
      },
    },
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackground prefersReducedMotion={prefersReducedMotion || false} />

      {/* Optional subtle grid pattern */}
      <div 
        className="fixed inset-0 -z-5 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(248, 250, 252, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(248, 250, 252, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
          <motion.div
            className="w-full max-w-[680px] mx-auto text-center space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Logo/Brand Mark */}
            <motion.div variants={itemVariants} className="mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-sage-green animate-pulse" />
                <span className="text-sm font-medium text-gray-soft tracking-wide">
                  EARLY ACCESS · LIMITED COHORT
                </span>
              </div>
            </motion.div>

            {/* Hero Title */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.1]"
              style={{
                background: 'linear-gradient(180deg, #F8FAFC 0%, rgba(248, 250, 252, 0.8) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: '0 2px 20px rgba(59, 130, 246, 0.1)',
              }}
            >
              An Advisor in Your Ear.
              <br />
              A Strategist in Your Pocket.
            </motion.h1>

            {/* Subheader */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-soft max-w-[580px] mx-auto leading-relaxed"
            >
              Join the waitlist for early access to ADVAI — real-time AI intelligence for negotiations, deals, and beyond.
            </motion.p>

            {/* Email Form Card */}
            <motion.div variants={itemVariants} className="pt-4">
              <EmailFormCard />
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center gap-6 pt-6 opacity-70"
            >
              <div className="flex items-center gap-2 text-sm text-gray-soft">
                <span className="text-sage-green">✓</span>
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-soft">
                <span className="text-electric-blue">⚡</span>
                <span>Instant Access</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-soft">
                <span className="text-amber-warm">✓</span>
                <span>No Credit Card</span>
              </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              variants={itemVariants}
              className="pt-12"
              animate={prefersReducedMotion ? {} : { y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg
                className="w-6 h-6 mx-auto text-gray-soft/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </motion.div>
          </motion.div>
        </section>

        {/* Feature Highlights Section */}
        <section className="px-6 py-24">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="text-3xl md:text-4xl font-semibold text-center mb-16 text-pearl"
            >
              Intelligence That Moves With You
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {featureHighlights.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                    ease: [0.22, 0.61, 0.36, 1],
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? {}
                      : {
                          y: -8,
                          transition: { duration: 0.2 },
                        }
                  }
                  className="relative group"
                >
                  <div className="relative backdrop-blur-[24px] bg-white/[0.06] border border-white/10 rounded-2xl p-8 h-full transition-all duration-200 hover:bg-white/[0.08] hover:border-white/20">
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-semibold mb-3 text-pearl">
                      {feature.title}
                    </h3>
                    <p className="text-gray-soft leading-relaxed">
                      {feature.description}
                    </p>
                    
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-electric-blue/0 to-sage-green/0 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="px-6 py-24">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="text-3xl md:text-4xl font-semibold text-center mb-12 text-pearl"
            >
              Built for the Moments That Matter
            </motion.h2>

            <div className="flex flex-wrap justify-center gap-4">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={useCase.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="backdrop-blur-[24px] bg-white/[0.06] border border-white/10 rounded-full px-6 py-3 flex items-center gap-3 hover:bg-white/[0.08] transition-all"
                >
                  <span className="text-2xl">{useCase.icon}</span>
                  <span className="text-gray-soft font-medium">{useCase.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="px-6 py-24">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="text-3xl md:text-4xl font-semibold text-center mb-12 text-pearl"
            >
              Questions & Answers
            </motion.h2>

            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <motion.details
                  key={item.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className="backdrop-blur-[24px] bg-white/[0.06] border border-white/10 rounded-2xl overflow-hidden group"
                >
                  <summary className="px-6 py-5 cursor-pointer font-semibold text-pearl text-lg list-none flex items-center justify-between hover:bg-white/[0.04] transition-all">
                    {item.question}
                    <svg
                      className="w-5 h-5 text-gray-soft transition-transform group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </summary>
                  <div className="px-6 pb-5 text-gray-soft leading-relaxed">
                    {item.answer}
                  </div>
                </motion.details>
              ))}
            </div>
          </div>
        </section>

        {/* Footer CTA Section */}
        <section className="px-6 py-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl mx-auto text-center space-y-8"
          >
            <h3 className="text-3xl md:text-4xl font-semibold text-pearl">
              Ready to Transform Your Deal-Making?
            </h3>
            <p className="text-xl text-gray-soft">
              Join the operators shaping the next era of strategic intelligence.
            </p>
            <EmailFormCard variant="compact" />
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-8 border-t border-white/10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-soft">
              <p>© 2024 ADVAI. Engineered for Excellence.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-pearl transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-pearl transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
