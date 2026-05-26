import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils.js'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>

@customElement('mz-button')
export class MzButton extends LitElement {
  // Shadow DOM off — Tailwind classes from outside work as-is
  override createRenderRoot() {
    return this
  }

  @property({ reflect: true }) variant: ButtonVariant = 'default'
  @property({ reflect: true }) size: ButtonSize = 'default'
  @property({ type: Boolean, reflect: true }) disabled = false
  @property() type: 'button' | 'submit' | 'reset' = 'button'
  @property() class = ''

  // In light DOM mode, Lit appends rendered content after existing children
  // rather than replacing them. We capture and clear children before the
  // first render so they can be placed inside the native <button>.
  private _lightSlot: Node[] = []

  override connectedCallback() {
    this._lightSlot = Array.from(this.childNodes)
    this._lightSlot.forEach((n) => this.removeChild(n))
    super.connectedCallback()
  }

  override render() {
    return html`
      <button
        type=${this.type}
        class=${cn(buttonVariants({ variant: this.variant, size: this.size }), this.class)}
        ?disabled=${this.disabled}
      >
        ${this._lightSlot}
      </button>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mz-button': MzButton
  }
}
