import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: {
    default: 'Population Simulator - Global Birth Rate Crisis Visualization',
    template: '%s | Population Simulator',
  },
  description: 'Interactive 3D globe visualization of the global demographic crisis. Explore birth rates, population projections, and simulate 100-year demographic futures for 200+ countries.',
  authors: [{ name: 'YonYonWare', url: 'https://park-labs.com' }],
  creator: 'YonYonWare',
  publisher: 'YonYonWare',
  keywords: [
    'population simulator',
    'birth rate',
    'demographic crisis',
    'population projection',
    'fertility rate',
    'world population',
    'South Korea birth rate',
    'Japan population decline',
    'global demographics',
    '3D globe visualization',
    'population pyramid',
    'aging society',
  ],
  metadataBase: new URL('https://population-simulator.park-labs.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Population Simulator - Visualize the Global Demographic Crisis',
    description: 'Interactive 3D globe showing birth rates worldwide. Run 100-year population simulations and explore the demographic future of 200+ countries.',
    url: 'https://population-simulator.park-labs.com',
    siteName: 'Population Simulator',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Population Simulator - Interactive 3D globe showing global birth rates',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Population Simulator - Global Birth Rate Crisis',
    description: 'Explore the demographic crisis with interactive 3D visualizations. See how populations will change over the next 100 years.',
    creator: '@YoungsuPark6',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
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
  verification: {
    // Add your verification codes here if needed
    // google: 'your-google-verification-code',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Population Simulator',
  description: 'Interactive 3D globe visualization of global demographic trends and birth rate crisis. Simulate population futures for 200+ countries.',
  url: 'https://population-simulator.park-labs.com',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web Browser',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  author: {
    '@type': 'Person',
    name: 'YonYonWare',
    url: 'https://park-labs.com',
  },
  screenshot: 'https://population-simulator.park-labs.com/og-image.png',
  featureList: [
    '3D interactive globe visualization',
    '100-year population projections',
    'Birth rate data for 200+ countries',
    'Population pyramid charts',
    'Mars colonization simulator',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}