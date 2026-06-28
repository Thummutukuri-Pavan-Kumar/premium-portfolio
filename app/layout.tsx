import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { LoadingScreen } from '@/components/ui/loading-screen'
import { ParticleBackground } from '@/components/ui/particle-background'
import { ScrollProgress } from '@/components/ui/scroll-progress'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Thummutukuri Pavan Kumar | Backend Developer & AI Engineer',
  description: 'Portfolio of Thummutukuri Pavan Kumar - Backend Developer and AI Engineer specializing in Python, FastAPI, and Machine Learning. Currently pursuing MCA in Bengaluru.',
  keywords: [
    'backend developer',
    'AI engineer', 
    'Python developer',
    'FastAPI',
    'machine learning',
    'portfolio',
    'Thummutukuri Pavan Kumar',
    'MCA student',
    'Bengaluru',
  ],
  authors: [{ name: 'Thummutukuri Pavan Kumar' }],
  creator: 'Thummutukuri Pavan Kumar',
  openGraph: {
    title: 'Thummutukuri Pavan Kumar | Backend Developer & AI Engineer',
    description: 'Portfolio of Thummutukuri Pavan Kumar - Backend Developer and AI Engineer',
    type: 'website',
    locale: 'en_IN',
    siteName: 'TPK Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thummutukuri Pavan Kumar | Backend Developer & AI Engineer',
    description: 'Portfolio of Thummutukuri Pavan Kumar - Backend Developer and AI Engineer',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-inter bg-background text-foreground antialiased`}>
        <LoadingScreen />
        <ScrollProgress />
        <ParticleBackground />
        <Navigation />
        <main className="relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}