import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-screen-xl items-center px-6">
          <span className="text-sm font-semibold">mzui</span>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
        <div className="inline-flex items-center rounded-full border px-3 py-1 text-xs text-muted-foreground">
          Built with Lit &amp; Tailwind CSS
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Web Components,
          <br />
          done right.
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Copy-paste UI components built on Web Standards. Framework-agnostic,
          Tailwind-styled, shadcn-compatible.
        </p>
        <div className="flex gap-3">
          <Link
            href="/docs/components/button"
            className="inline-flex h-10 items-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Get Started
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center rounded-md border px-6 text-sm font-medium hover:bg-accent transition-colors"
          >
            GitHub
          </a>
        </div>
      </main>
    </div>
  )
}
