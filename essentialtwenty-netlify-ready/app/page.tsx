import Container from '@/components/Container'
import CTAButton from '@/components/CTAButton'
import Link from 'next/link'

export default function Page(){
  return (
    <>
      <section className="py-20">
        <Container>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-semibold leading-tight">เร่งผลลัพธ์โฆษณา ด้วยทีม Performance ที่วัดผลได้ทุกบาท</h1>
              <p className="mt-4 text-black/70">Understanding Your Customers, Growing Your Business.</p>
              <div className="mt-6 flex gap-3">
                <CTAButton />
                <Link href="/case-studies" className="inline-flex items-center rounded-2xl border px-5 py-3">ดูผลงาน</Link>
              </div>
            </div>
            <div className="rounded-2xl border border-black/10 p-6">
              <div className="text-sm text-black/60 mb-2">บริการหลัก</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link href="/services/advertising" className="rounded-xl border p-4 hover:shadow-sm transition">
                  <div className="font-medium">Advertising</div>
                  <div className="text-xs text-black/60 mt-1">Meta • Google • TikTok • LINE</div>
                </Link>
                <Link href="/services/creative" className="rounded-xl border p-4 hover:shadow-sm transition">
                  <div className="font-medium">Creative</div>
                  <div className="text-xs text-black/60 mt-1">UGC • Hooks • Ad Angles</div>
                </Link>
                <Link href="/services/digital-enabler" className="rounded-xl border p-4 hover:shadow-sm transition">
                  <div className="font-medium">Digital Enabler</div>
                  <div className="text-xs text-black/60 mt-1">GA4 • CAPI • LTV Dashboard</div>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-gray-50 border-y">
        <Container>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">บทความล่าสุด</h2>
            <Link href="/blog" className="text-brand">ดูทั้งหมด</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Placeholder cards until CMS is wired */}
            <div className="rounded-2xl border p-5">
              <div className="text-xs text-black/60">Soon</div>
              <div className="font-semibold mt-1">เรากำลังย้ายบทความจาก Facebook มาไว้ที่นี่</div>
              <p className="text-sm text-black/70 mt-2">ทีมกำลังจัดระเบียบหัวข้อและทำ SEO ให้เหมาะกับเว็บไซต์</p>
            </div>
            <div className="rounded-2xl border p-5">
              <div className="text-xs text-black/60">Soon</div>
              <div className="font-semibold mt-1">Case Studies พร้อมตัวเลขจริง</div>
              <p className="text-sm text-black/70 mt-2">เราจะโชว์กราฟ ROAS, CPM, CTR แบบอ่านง่าย</p>
            </div>
            <div className="rounded-2xl border p-5">
              <div className="text-xs text-black/60">Soon</div>
              <div className="font-semibold mt-1">Performance Playbooks</div>
              <p className="text-sm text-black/70 mt-2">Checklists & Frameworks สำหรับทีมการตลาด</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
