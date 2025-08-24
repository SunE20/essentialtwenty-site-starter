import { ReactNode } from 'react'

export default function Prose({ children }: { children: ReactNode }) {
  return <div className="prose prose-zinc max-w-none">{children}</div>
}
