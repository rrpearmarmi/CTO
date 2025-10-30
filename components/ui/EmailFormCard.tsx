'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address').min(1, 'Email is required'),
})

type EmailFormData = z.infer<typeof emailSchema>

type FormState = 'idle' | 'loading' | 'success' | 'error'

interface EmailFormCardProps {
  variant?: 'default' | 'compact'
}

export default function EmailFormCard({ variant = 'default' }: EmailFormCardProps) {
  const [formState, setFormState] = useState<FormState>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
  })

  const onSubmit = async (data: EmailFormData) => {
    setFormState('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()
      
      if (!response.ok) {
        throw new Error(result.message || 'Failed to join waitlist')
      }

      setFormState('success')
      reset()

      // Reset to idle after 3 seconds
      setTimeout(() => {
        setFormState('idle')
      }, 3000)
    } catch (error) {
      setFormState('error')
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
      setTimeout(() => {
        setFormState('idle')
      }, 3000)
    }
  }

  const isCompact = variant === 'compact'

  return (
    <motion.div
      className={`relative w-full ${isCompact ? 'max-w-md' : 'max-w-[480px]'} mx-auto`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
    >
      <div
        className={`
          relative backdrop-blur-[24px] bg-white/[0.08] 
          border border-white/[0.12] rounded-3xl
          ${isCompact ? 'p-8' : 'p-12'}
          shadow-[0_8px_32px_rgba(0,0,0,0.3)]
          transition-all duration-200
        `}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="relative">
            <input
              {...register('email')}
              type="email"
              placeholder="your.email@company.com"
              disabled={formState === 'loading' || formState === 'success'}
              className={`
                w-full h-14 px-6 rounded-2xl
                bg-white/5 border-2 border-white/15
                text-pearl placeholder:text-gray-soft/60
                transition-all duration-200
                focus:outline-none focus:border-electric-blue/60 
                focus:bg-white/[0.08] focus:shadow-[0_0_20px_rgba(59,130,246,0.15)]
                disabled:opacity-50 disabled:cursor-not-allowed
                ${errors.email ? 'border-red-400/60' : ''}
              `}
            />
            <AnimatePresence>
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute -bottom-6 left-1 text-sm text-red-400"
                >
                  {errors.email.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            type="submit"
            disabled={formState === 'loading' || formState === 'success'}
            className={`
              relative w-full h-14 rounded-2xl font-semibold text-white
              transition-all duration-200 overflow-hidden
              disabled:cursor-not-allowed
              ${
                formState === 'success'
                  ? 'bg-gradient-to-r from-sage-green to-emerald-500'
                  : 'bg-gradient-to-r from-amber-warm to-orange-500 hover:brightness-110'
              }
            `}
            whileTap={{ scale: formState === 'loading' ? 1 : 0.98 }}
          >
            <AnimatePresence mode="wait">
              {formState === 'loading' && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center gap-2"
                >
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Joining...</span>
                </motion.div>
              )}

              {formState === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>You're on the list!</span>
                </motion.div>
              )}

              {(formState === 'idle' || formState === 'error') && (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Join the Waitlist
                </motion.span>
              )}
            </AnimatePresence>

            {/* Success confetti effect */}
            {formState === 'success' && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white rounded-full"
                    style={{
                      left: '50%',
                      top: '50%',
                    }}
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{
                      scale: [0, 1, 0],
                      x: Math.cos((i / 12) * Math.PI * 2) * 100,
                      y: Math.sin((i / 12) * Math.PI * 2) * 100,
                      opacity: [1, 1, 0],
                    }}
                    transition={{
                      duration: 0.8,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </motion.div>
            )}
          </motion.button>

          {errorMessage && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-sm text-red-400"
            >
              {errorMessage}
            </motion.p>
          )}
        </form>

        {/* Subtle glow effect */}
        <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>
    </motion.div>
  )
}
