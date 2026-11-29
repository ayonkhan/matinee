import type { PropsWithChildren } from 'hono/jsx'

export type LinkTone = 'accent' | 'muted'

export type LinkProps = PropsWithChildren<{
  href: string
  // "accent" is the main link on a screen. "muted" is a quieter one that should not compete with it.
  tone?: LinkTone
  // A link on its own line, such as "Use a different email". It gets small text and a tap area of 44px
  // on a phone. Without it the link sits inside a sentence and takes on that sentence's size.
  standalone?: boolean
  class?: string
}>

const tones: Record<LinkTone, string> = {
  accent: 'text-accent-text',
  muted: 'text-muted hover:text-ink',
}

const base =
  'rounded-sm no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text'

// Small, medium weight, and tall enough to tap. With a mouse or trackpad the tap area is shorter.
const standaloneBox = 'inline-flex min-h-11 items-center font-sans text-sm font-medium pointer-fine:min-h-9'

// A text link. Something that does an action, such as sending a form, is a Button instead.
export function Link(props: LinkProps) {
  const { href, tone = 'accent', standalone, children } = props

  const classes = [base, tones[tone], standalone ? standaloneBox : '', props.class ?? ''].filter(Boolean).join(' ')

  return (
    <a href={href} class={classes}>
      {children}
    </a>
  )
}
