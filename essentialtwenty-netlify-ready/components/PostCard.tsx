import Link from 'next/link'

export default function PostCard({ slug, title, excerpt, date }:{slug:string,title:string,excerpt:string,date:string}) {
  return (
    <Link href={`/blog/${slug}`} className="block rounded-2xl border border-black/10 p-5 hover:shadow-sm transition">
      <div className="text-xs text-black/60">{new Date(date).toLocaleDateString()}</div>
      <div className="font-semibold text-lg mt-1">{title}</div>
      <p className="text-sm text-black/70 mt-2 line-clamp-3">{excerpt}</p>
      <div className="text-sm text-brand mt-3">อ่านต่อ →</div>
    </Link>
  )
}
