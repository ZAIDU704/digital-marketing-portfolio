import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const title = 'Bilal Ahmad Dar — Digital Creative & Technology Professional'
const description =
  'Portfolio of Bilal Ahmad Dar: digital marketing, graphic design, video editing, web development, cybersecurity fundamentals, AI tools and computer operations.'

export const metadata: Metadata = {
  title,
  description,
  generator: 'v0.app',
  keywords: [
    'Bilal Ahmad Dar',
    'portfolio',
    'digital marketing',
    'video editing',
    'graphic design',
    'web development',
    'cybersecurity',
    'AI tools',
    'Kashmir',
  ],
  authors: [{ name: 'Bilal Ahmad Dar' }],
  openGraph: {
    title,
    description,
    type: 'profile',
    images: [{ url: '/digital-marketing-portfolio/portfolio/digital-marketing-cover.png', width: 2720, height: 1530 }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/digital-marketing-portfolio/portfolio/digital-marketing-cover.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/digital-marketing-portfolio/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b0c10',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
