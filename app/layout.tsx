import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Noordelikes Rugby Club',
  description: 'Amateur rugby club in Polokwane, Limpopo. Est. 1970. Six league titles.',
  keywords: 'rugby, Polokwane, Noordelikes, rugby club, Limpopo, amateur rugby',
  authors: [{ name: 'Noordelikes Rugby Club' }],
  openGraph: {
    title: 'Noordelikes Rugby Club',
    description: 'Join us for the Young Guns vs Old Guns match on 6 Dec 2025!',
    url: 'https://noordelikes.co.za',
    siteName: 'Noordelikes Rugby Club',
    images: [
      {
        url: '/images/logo.png',
        height: 630,
      },
    ],
    locale: 'en_ZA',
    type: 'website',
  },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}