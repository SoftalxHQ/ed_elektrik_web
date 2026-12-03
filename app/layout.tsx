import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) } : {}),
  title: {
    default: 'ED Elektriks | Electrical Engineering & Power Solutions',
    template: '%s | ED Elektriks',
  },
  description: 'Electrical engineering, installation, FTTH infrastructure, solar energy and power solutions for residential, commercial and industrial clients.',
  applicationName: 'ED Elektriks',
  openGraph: {
    type: 'website',
    title: 'ED Elektriks | Electrical Engineering & Power Solutions',
    description: 'Powering connections. Engineering possibilities. Electrical engineering, infrastructure and power solutions.',
    siteName: 'ED Elektriks',
    images: [{ url: '/images/engineer-hero.png', width: 1536, height: 1024, alt: 'Electrical engineer working on an installation' }],
  },
  twitter: { card: 'summary_large_image', title: 'ED Elektriks | Electrical Engineering & Power Solutions', description: 'Powering connections. Engineering possibilities.', images: ['/images/engineer-hero.png'] },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#171C1B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
