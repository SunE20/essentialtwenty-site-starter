import Container from '@/components/Container'
import CTAButton from '@/components/CTAButton'

export default function Page(){
  return (
    <section className="py-16">
      <Container>
        <h1 className="text-3xl font-semibold">Digital Enabler</h1>
        <p className="text-black/70 mt-3">โครงสร้างข้อมูลและการวัดผล เพื่อการตัดสินใจด้วยตัวเลข</p>
        <ul className="list-disc ml-6 mt-4 space-y-1 text-black/80">
          <li>GA4, Conversion API, Server Events</li>
          <li>Attribution & LTV modeling</li>
          <li>Looker/Metabase dashboards</li>
        </ul>
        <div className="mt-6"><CTAButton/></div>
      </Container>
    </section>
  )
}
