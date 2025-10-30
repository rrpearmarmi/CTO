import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ADVAI — An Advisor in Your Ear, A Strategist in Your Pocket',
  description: 'Join the waitlist for early access to ADVAI — real-time AI intelligence for negotiations, deals, and beyond. Professional AI for business contexts.',
  keywords: [
    'AI intelligence',
    'business negotiations',
    'deal making',
    'strategic AI',
    'real-time AI',
    'negotiation support',
    'business AI assistant',
  ],
  authors: [{ name: 'ADVAI' }],
  openGraph: {
    title: 'ADVAI — An Advisor in Your Ear, A Strategist in Your Pocket',
    description: 'Join the waitlist for early access to ADVAI — real-time AI intelligence for negotiations, deals, and beyond.',
    type: 'website',
    siteName: 'ADVAI',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ADVAI — Real-Time AI Intelligence',
    description: 'Professional AI intelligence for negotiations, deals, and beyond.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
