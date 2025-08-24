import Link from 'next/link'
import Container from './Container'
import CTAButton from './CTAButton'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-black/5">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="font-semibold text-lg">EssentialTwenty</Link>
          <nav className="hidden md:flex gap-6 text-sm">
            <Link href="/services" className="hover:underline">Services</Link>
            <Link href="/case-studies" className="hover:underline">Case Studies</Link>
            <Link href="/blog" className="hover:underline">Blog</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </nav>
          <div className="hidden md:block"><CTAButton /></div>
        </div>
      </Container>
    </header>
  )
}
