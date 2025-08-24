import Link from 'next/link'
import Container from './Container'
import CTAButton from './CTAButton'

export default function Footer() {
  return (
    <footer className="border-t border-black/5 py-10 mt-24">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="font-semibold text-lg mb-2">EssentialTwenty</div>
            <p className="text-sm text-black/70">Understanding Your Customers, Growing Your Business.</p>
            <div className="mt-4"><CTAButton /></div>
          </div>
          <div>
            <div className="font-semibold mb-2">Company</div>
            <ul className="space-y-1 text-sm">
              <li><Link href="/about" className="hover:underline">About</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact</Link></li>
              <li><Link href="/privacy" className="hover:underline">Privacy</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Services</div>
            <ul className="space-y-1 text-sm">
              <li><Link href="/services/advertising" className="hover:underline">Advertising</Link></li>
              <li><Link href="/services/creative" className="hover:underline">Creative</Link></li>
              <li><Link href="/services/digital-enabler" className="hover:underline">Digital Enabler</Link></li>
            </ul>
          </div>
        </div>
        <div className="text-xs text-black/60 mt-8">© {new Date().getFullYear()} EssentialTwenty. All rights reserved.</div>
      </Container>
    </footer>
  )
}
