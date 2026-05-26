'use client'

import { useState, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface PreviewTabsProps {
  previewHtml: string
  highlightedCode: string
  rawCode: string
}

export function PreviewTabs({ previewHtml, highlightedCode, rawCode }: PreviewTabsProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview')
  const [copied, setCopied] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    import('@mzui/ui')
  }, [])

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.innerHTML = previewHtml
    }
  }, [previewHtml, activeTab])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(rawCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="overflow-hidden rounded-xl border">
      <div className="flex items-center justify-between border-b px-1">
        <div className="flex">
          {(['preview', 'code'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'border-b-2 px-4 py-2 text-sm font-medium capitalize transition-colors',
                activeTab === tab
                  ? 'border-foreground text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        {activeTab === 'code' && (
          <button
            onClick={handleCopy}
            className="mr-2 rounded px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        )}
      </div>

      {activeTab === 'preview' ? (
        <div
          ref={containerRef}
          className="flex min-h-48 items-center justify-center p-10"
        />
      ) : (
        <div
          className="[&>pre]:overflow-x-auto [&>pre]:p-5 [&>pre]:text-sm [&>pre]:leading-relaxed"
          dangerouslySetInnerHTML={{ __html: highlightedCode }}
        />
      )}
    </div>
  )
}
