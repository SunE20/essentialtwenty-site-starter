import Container from '@/components/Container'
import Link from 'next/link'

export default function Blog(){
  return (
    <section className="py-16">
      <Container>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold">Blog</h1>
          <Link href="/admin" className="text-sm text-brand">เข้าสู่ระบบเขียนบทความ</Link>
        </div>
        <p className="text-black/70 mt-3">พื้นที่รวมความรู้ Performance Marketing, Case Studies, และแนวทางปฏิบัติ</p>
        <div className="rounded-2xl border p-6 mt-6">
          <div className="text-sm text-black/60">ยังไม่มีบทความ</div>
          <div className="font-medium mt-1">เริ่มเขียนบทความแรกจากเมนู Admin</div>
        </div>
      </Container>
    </section>
  )
}
