import { Header } from '@/components/header'
import { Sidebar } from '@/components/sidebar'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="mx-auto flex w-full max-w-screen-xl flex-1 gap-0">
        <Sidebar />
        <main className="flex-1 px-8 py-10 min-w-0">{children}</main>
      </div>
    </div>
  )
}
