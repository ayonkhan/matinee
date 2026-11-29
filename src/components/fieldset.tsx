import type { PropsWithChildren } from 'hono/jsx'
import { describedBy, FieldFrame, FieldMessage, type FieldLayout } from './form-parts'

export type FieldsetProps = PropsWithChildren<{
  id: string
  legend: string
  hint?: string
  error?: string
  required?: boolean
  // stacked is the default. row puts the legend on the left and the controls on the right from wider screens up.
  layout?: FieldLayout
  class?: string
}>

// A group of related controls with one heading, such as the options of a radio group.
export function Fieldset(props: FieldsetProps) {
  const { id, legend, hint, error, children } = props

  const star = props.required ? (
    <span class="text-danger-text" aria-hidden="true">
      {' '}
      *
    </span>
  ) : null

  // A legend cannot be moved beside the controls it names. So a row is a plain group that is labelled
  // by its heading, which a screen reader announces in the same way.
  if (props.layout === 'row') {
    return (
      <div
        role="group"
        aria-labelledby={`${id}-legend`}
        aria-describedby={describedBy(id, hint, error)}
        class={['min-w-0', props.class ?? ''].filter(Boolean).join(' ')}
      >
        <FieldFrame
          layout="row"
          id={id}
          hint={hint}
          error={error}
          heading={
            <span id={`${id}-legend`} class="type-label">
              {legend}
              {star}
            </span>
          }
        >
          <div class="flex flex-col">{children}</div>
        </FieldFrame>
      </div>
    )
  }

  return (
    <fieldset aria-describedby={describedBy(id, hint, error)} class={['min-w-0', props.class ?? ''].filter(Boolean).join(' ')}>
      <legend class="type-label mb-1 p-0">
        {legend}
        {star}
      </legend>

      <div class="flex flex-col">{children}</div>

      {hint || error ? (
        <div class="mt-1">
          <FieldMessage id={id} hint={hint} error={error} />
        </div>
      ) : null}
    </fieldset>
  )
}
