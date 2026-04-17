import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SigCraft — Professional Email Signatures in Seconds',
  description: 'Create stunning, professional email signatures for Gmail, Outlook, Apple Mail and more. Free to start, no design skills needed. Used by 12,000+ professionals.',
  keywords: 'email signature, signature generator, gmail signature, outlook signature, professional email, email branding',
  openGraph: {
    title: 'SigCraft — Professional Email Signatures in Seconds',
    description: 'Create stunning, professional email signatures for Gmail, Outlook, Apple Mail and more.',
    type: 'website',
    url: 'https://thakoreh.github.io/sigcraft',
    siteName: 'SigCraft',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SigCraft — Professional Email Signatures',
    description: 'Create stunning email signatures in seconds. Free to start.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
