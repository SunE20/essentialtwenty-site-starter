'use client'
import { useEffect, useState } from 'react'
import Container from '@/components/Container'
import { supabase } from '@/lib/supabaseClient'

type Post = {
  id?: string
  title: string
  slug: string
  excerpt: string
  content: string
  status: 'draft' | 'published'
}

export default function Editor(){
  const [session, setSession] = useState<any>(null)
  const [post, setPost] = useState<Post>({ title: '', slug: '', excerpt: '', content: '', status: 'draft' })

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
  }, [])

  const save = async () => {
    if(!post.title || !post.slug) return alert('กรอก Title และ Slug')
    const { data, error } = await supabase
      .from('posts')
      .upsert({ ...post }, { onConflict: 'slug' })
      .select()
    if (error) alert(error.message)
    else alert('บันทึกสำเร็จ')
  }

  if(!session){
    return (
      <section className="py-16">
        <Container>
          <div className="text-black/70">กรุณาเข้าสู่ระบบจากหน้า /admin ก่อน</div>
        </Container>
      </section>
    )
  }

  return (
    <section className="py-16">
      <Container>
        <h1 className="text-2xl font-semibold">เขียนบทความ</h1>
        <div className="mt-6 grid gap-4 max-w-3xl">
          <input className="rounded-xl border px-4 py-3" placeholder="Title" value={post.title} onChange={e=>setPost({...post, title: e.target.value})}/>
          <input className="rounded-xl border px-4 py-3" placeholder="Slug (ตัวอย่าง: how-to-scale-roas)" value={post.slug} onChange={e=>setPost({...post, slug: e.target.value})}/>
          <textarea className="rounded-xl border px-4 py-3 h-24" placeholder="Excerpt" value={post.excerpt} onChange={e=>setPost({...post, excerpt: e.target.value})}/>
          <textarea className="rounded-xl border px-4 py-3 h-64 font-mono" placeholder="เนื้อหาหลัก (รองรับ Markdown เบื้องต้น)" value={post.content} onChange={e=>setPost({...post, content: e.target.value})}/>
          <div className="flex items-center gap-3">
            <select className="rounded-xl border px-3 py-2" value={post.status} onChange={e=>setPost({...post, status: e.target.value as any})}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <button onClick={save} className="rounded-xl bg-black text-white px-5 py-2">Save</button>
          </div>
        </div>
      </Container>
    </section>
  )
}
