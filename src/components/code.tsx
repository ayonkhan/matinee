import type { PropsWithChildren } from 'hono/jsx'

export type CodeProps = PropsWithChildren<{
  class?: string
}>

// A short piece of code inside a sentence, such as a prop name, a file name or a command.
// Longer code, or code that someone will copy, goes in a CopyBlock.
export function Code(props: CodeProps) {
  const classes = ['type-code rounded-control bg-sunken px-1.5 py-0.5 text-ink', props.class ?? '']
    .filter(Boolean)
    .join(' ')

  return <code class={classes}>{props.children}</code>
}
