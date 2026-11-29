import type { Child, PropsWithChildren } from 'hono/jsx'

// Pieces shared by Field and the other form controls, so they all look and read the same.

const control =
  'block w-full rounded-control border bg-raised text-ink placeholder:text-muted focus:border-accent-text focus:outline-none focus:ring-2 focus:ring-accent-text/30'

// Padding, font and text size. A control can swap these, for example a bigger code input.
// With a mouse or trackpad the box is a little shorter than it is for a finger.
export const defaultSize = 'px-4 py-3 pointer-fine:py-2 font-sans text-base'

// Classes for the box of a text-like control.
export function controlClasses(
  state: { error?: boolean; readonly?: boolean; disabled?: boolean },
  size: string = defaultSize,
) {
  return [
    control,
    size,
    state.error ? 'border-danger-line' : 'border-line',
    state.readonly ? 'bg-sunken text-muted' : '',
    state.disabled ? 'cursor-not-allowed opacity-60' : '',
  ]
    .filter(Boolean)
    .join(' ')
}

// The control points at the message under it, so screen readers read both together.
// An error comes first because it matters more than the hint.
export function describedBy(id: string, hint?: string, error?: string) {
  if (error) return `${id}-error`
  if (hint) return `${id}-hint`
  return undefined
}

// The hint under a control, or the error that replaces it.
export function FieldMessage(props: { id: string; hint?: string; error?: string }) {
  if (props.error) {
    return (
      <p id={`${props.id}-error`} class="font-sans text-sm text-danger-text">
        {props.error}
      </p>
    )
  }

  if (props.hint) {
    return (
      <p id={`${props.id}-hint`} class="type-hint">
        {props.hint}
      </p>
    )
  }

  return null
}

// stacked puts the label above the control. row puts the label and its hint on the left and the control on the right,
// from wider screens up. On a phone a row stacks too.
export type FieldLayout = 'stacked' | 'row'

export type FieldFrameProps = PropsWithChildren<{
  layout?: FieldLayout
  id: string
  // The label, or the legend of a group.
  heading: Child
  hint?: string
  error?: string
  class?: string
}>

// The frame around a form control: its label, the control and the message under it.
// Field, Select and the group controls all use it, so they lay out the same way.
export function FieldFrame(props: FieldFrameProps) {
  const { layout = 'stacked', id, heading, hint, error, children } = props

  if (layout === 'row') {
    return (
      <div
        class={['flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6', props.class ?? '']
          .filter(Boolean)
          .join(' ')}
      >
        <div class="flex min-w-0 flex-col gap-1 sm:flex-1 sm:pt-3">
          {heading}
          <FieldMessage id={id} hint={hint} />
        </div>
        <div class="flex w-full flex-col gap-2 sm:w-72 sm:shrink-0">
          {children}
          <FieldMessage id={id} error={error} />
        </div>
      </div>
    )
  }

  return (
    <div class={['flex flex-col gap-2', props.class ?? ''].filter(Boolean).join(' ')}>
      {heading}
      {children}
      <FieldMessage id={id} hint={hint} error={error} />
    </div>
  )
}
