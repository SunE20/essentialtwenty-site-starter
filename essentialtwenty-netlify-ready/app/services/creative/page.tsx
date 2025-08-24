import Container from '@/components/Container'
import CTAButton from '@/components/CTAButton'

export default function Page(){
  return (
    <section className="py-16">
      <Container>
        <h1 className="text-3xl font-semibold">Creative</h1>
        <p className="text-black/70 mt-3">ครีเอทีฟเพื่อ Conversion ที่ออกแบบเพื่อแพลตฟอร์มและอัลกอริทึม</p>
        <ul className="list-disc ml-6 mt-4 space-y-1 text-black/80">
          <li>UGC/Creator, Hook variations, Offer framing</li>
          <li>Ad Angles, Storyboards, Testing matrix</li>
          <li>Creative Analytics (Thumbstop rate, Hook hold, CTR)</li>
        </ul>
        <div className="mt-6"><CTAButton/></div>
      </Container>
    </section>
  )
}
