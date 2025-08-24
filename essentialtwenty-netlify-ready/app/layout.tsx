import './globals.css'
import type { Metadata } from 'next'
import { site } from '@/lib/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s · ${site.name}`
  },
  description: site.description,
  metadataBase: new URL(site.url),
  openGraph: { title: site.name, description: site.description, url: site.url, siteName: site.name },
  twitter: { card: 'summary_large_image', title: site.name, description: site.description }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className="antialiased">
        <Header/>
        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  )
}
