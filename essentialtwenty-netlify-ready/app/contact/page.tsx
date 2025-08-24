import Container from '@/components/Container'
import CTAButton from '@/components/CTAButton'

export default function Page(){
  return (
    <section className="py-16">
      <Container>
        <h1 className="text-3xl font-semibold">Contact</h1>
        <p className="text-black/70 mt-2">ติดต่อทีม EssentialTwenty ได้ที่นี่</p>
        <div className="mt-6"><CTAButton/></div>
      </Container>
    </section>
  )
}
