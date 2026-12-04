export type StepsProps = {
  // The name a screen reader gives the list, for example "Sign up".
  label: string
  // The names of the steps, in order. Keep them short, so the row fits a phone.
  steps: string[]
  // The step the user is on, counting from 1. The steps before it show a tick.
  current: number
  class?: string
}

const circle = 'flex size-[22px] shrink-0 items-center justify-center rounded-full border text-xs'

// A row that shows where the user is in a short flow that has a page for each step, for example
// account, details and confirm. It only shows the place, it does not move anyone: each step is its own page.
export function Steps(props: StepsProps) {
  const { label, steps, current } = props

  const classes = ['flex flex-wrap items-center gap-x-2.5 gap-y-2 font-sans text-sm', props.class ?? '']
    .filter(Boolean)
    .join(' ')

  return (
    <ol aria-label={label} class={classes}>
      {steps.map((name, index) => {
        const number = index + 1
        const done = number < current
        const here = number === current

        return (
          <li aria-current={here ? 'step' : undefined} class={`flex items-center gap-2.5 ${here ? 'text-ink' : 'text-muted'}`}>
            <span class="flex items-center gap-2 whitespace-nowrap">
              <span
                aria-hidden="true"
                class={`${circle} ${
                  here
                    ? 'border-accent bg-accent font-semibold text-accent-ink'
                    : done
                      ? 'border-accent text-accent-text'
                      : 'border-line'
                }`}
              >
                {done ? (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="size-3.5">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                ) : (
                  number
                )}
              </span>
              {name}
              {done ? <span class="sr-only"> (completed)</span> : null}
            </span>
            {number < steps.length ? (
              <span aria-hidden="true" class={`h-px w-4 sm:w-7 ${done ? 'bg-accent' : 'bg-line'}`} />
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}
