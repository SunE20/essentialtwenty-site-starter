import Container from '@/components/Container'
import Link from 'next/link'

export default function Services(){
  const items = [
    { href: '/services/advertising', title: 'Advertising', desc: 'Meta, Google, TikTok, LINE, Lazada, Shopee – เน้นยอดขายและ ROAS' },
    { href: '/services/creative', title: 'Creative', desc: 'ครีเอทีฟเพื่อ Conversion: UGC, Hooks, Ad Angles, Testing Plan' },
    { href: '/services/digital-enabler', title: 'Digital Enabler', desc: 'วัดผลและโครงสร้างข้อมูล: GA4, CAPI, Dashboard, LTV' },
  ]
  return (
    <section className="py-16">
      <Container>
        <h1 className="text-3xl font-semibold mb-6">บริการของเรา</h1>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map(i => (
            <Link key={i.href} href={i.href} className="rounded-2xl border p-6 hover:shadow-sm transition">
              <div className="font-semibold">{i.title}</div>
              <div className="text-sm text-black/70 mt-2">{i.desc}</div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
