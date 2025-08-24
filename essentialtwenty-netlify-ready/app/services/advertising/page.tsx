import Container from '@/components/Container'
import CTAButton from '@/components/CTAButton'

export default function Page(){
  return (
    <section className="py-16">
      <Container>
        <h1 className="text-3xl font-semibold">Advertising</h1>
        <p className="text-black/70 mt-3">แผนยิงแอดครบช่องทาง เน้นยอดขายและ ROAS พร้อมแดชบอร์ดวัดผล</p>
        <ul className="list-disc ml-6 mt-4 space-y-1 text-black/80">
          <li>Meta, Google, TikTok, LINE</li>
          <li>โครงสร้างแคมเปญ: TOF/MOF/BOF (หรือ Performance Max / Advantage+)</li>
          <li>KPI: ROAS, CAC, CTR, CPM, ATC→PUR, MER</li>
          <li>Budget pacing & weekly optimization</li>
        </ul>
        <div className="mt-6"><CTAButton/></div>
      </Container>
    </section>
  )
}
