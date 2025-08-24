import Container from '@/components/Container'
import Prose from '@/components/Prose'

export default async function Page({ params }: { params: { slug: string } }){
  // Placeholder: real content will be loaded from Supabase "posts" table by slug
  const { slug } = params
  return (
    <section className="py-16">
      <Container>
        <Prose>
          <h1>กำลังเตรียมบทความ: {slug}</h1>
          <p>ทีมกำลังย้ายคอนเทนต์จาก Facebook มาเผยแพร่บนเว็บไซต์</p>
        </Prose>
      </Container>
    </section>
  )
}
