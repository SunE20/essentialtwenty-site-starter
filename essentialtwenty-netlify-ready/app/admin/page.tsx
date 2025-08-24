'use client'
import { useState } from 'react'
import Container from '@/components/Container'
import { supabase } from '@/lib/supabaseClient'

export default function Admin(){
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const signIn = async () => {
    const { data, error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin + '/admin/editor' } })
    if (error) alert(error.message)
    else setSent(true)
  }

  return (
    <section className="py-16">
      <Container>
        <h1 className="text-3xl font-semibold">Admin</h1>
        <p className="text-black/70 mt-2">เข้าสู่ระบบเพื่อเขียนบทความ (Magic Link)</p>
        {!sent ? (
          <div className="mt-6 max-w-md flex gap-3">
            <input className="w-full rounded-xl border px-4 py-3" placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)} />
            <button onClick={signIn} className="rounded-xl bg-black text-white px-5">Send Link</button>
          </div>
        ) : (
          <div className="mt-6 text-sm text-black/70">เราได้ส่งลิงก์เข้าสู่ระบบไปที่อีเมลของคุณแล้ว</div>
        )}
      </Container>
    </section>
  )
}
