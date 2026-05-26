import type { Metadata } from 'next'
import { PreviewTabs } from '@/components/preview-tabs'
import { highlight } from '@/lib/highlight'

export const metadata: Metadata = { title: 'Button' }

const PREVIEW_HTML = `<mz-button>Button</mz-button>`

const USAGE_CODE = `import '@mzui/ui'

<!-- HTML -->
<mz-button>Button</mz-button>
<mz-button variant="destructive">Delete</mz-button>
<mz-button variant="outline">Outline</mz-button>
<mz-button variant="secondary">Secondary</mz-button>
<mz-button variant="ghost">Ghost</mz-button>
<mz-button variant="link">Link</mz-button>`

const VARIANTS_HTML = `<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
  <mz-button variant="default">Default</mz-button>
  <mz-button variant="destructive">Destructive</mz-button>
  <mz-button variant="outline">Outline</mz-button>
  <mz-button variant="secondary">Secondary</mz-button>
  <mz-button variant="ghost">Ghost</mz-button>
  <mz-button variant="link">Link</mz-button>
</div>`

const SIZES_HTML = `<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
  <mz-button size="lg">Large</mz-button>
  <mz-button size="default">Default</mz-button>
  <mz-button size="sm">Small</mz-button>
</div>`

export default async function ButtonPage() {
  const [usageHighlighted, variantsCode, sizesCode] = await Promise.all([
    highlight(USAGE_CODE, 'html'),
    highlight(VARIANTS_HTML, 'html'),
    highlight(SIZES_HTML, 'html'),
  ])

  return (
    <div className="max-w-3xl space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Button</h1>
        <p className="text-lg text-muted-foreground">
          Displays a button or a component that looks like a button.
        </p>
      </div>

      <PreviewTabs
        previewHtml={PREVIEW_HTML}
        highlightedCode={usageHighlighted}
        rawCode={USAGE_CODE}
      />

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Variants</h2>
        <PreviewTabs
          previewHtml={VARIANTS_HTML}
          highlightedCode={variantsCode}
          rawCode={VARIANTS_HTML}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Sizes</h2>
        <PreviewTabs
          previewHtml={SIZES_HTML}
          highlightedCode={sizesCode}
          rawCode={SIZES_HTML}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Props</h2>
        <div className="overflow-hidden rounded-lg border text-sm">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Prop</th>
                <th className="px-4 py-3 text-left font-medium">Type</th>
                <th className="px-4 py-3 text-left font-medium">Default</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {[
                { prop: 'variant', type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"', def: '"default"' },
                { prop: 'size', type: '"default" | "sm" | "lg" | "icon"', def: '"default"' },
                { prop: 'disabled', type: 'boolean', def: 'false' },
                { prop: 'type', type: '"button" | "submit" | "reset"', def: '"button"' },
              ].map(({ prop, type, def }) => (
                <tr key={prop}>
                  <td className="px-4 py-3 font-mono text-xs">{prop}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{type}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{def}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
