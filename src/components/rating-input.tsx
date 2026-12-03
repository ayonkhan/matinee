import { Fieldset } from './fieldset'
import { starPath } from './stars'

export type RatingInputProps = {
  id: string
  legend: string
  name: string
  // How many stars there are. With whole steps the form sends a whole number from 1 to this.
  max?: number
  // 1 gives whole stars. 0.5 lets each star be tapped on its left half or its right half, and the form sends
  // numbers such as 3.5.
  step?: 1 | 0.5
  value?: number
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  class?: string
}

// Choose a rating by tapping a star. The stars are radio buttons, so it works without JavaScript.
// Each star is up to 44px wide and shrinks when the row runs out of room, so ten stars still fit a phone.
// For ten or more, a Select is easier to use on a small screen.
// With step 0.5 each star is two radio buttons, and each half of the star is the label of one of them.
export function RatingInput(props: RatingInputProps) {
  const { id, legend, name, max = 5, step = 1, value, hint, error, required, disabled } = props

  // The highest star comes first in the markup and the row is flipped on screen. That lets the stars
  // after a chosen one in the markup, which sit on its left on screen, light up with it. The rating-star
  // class in the theme does the colouring.
  const numbers = Array.from({ length: max }, (_, i) => max - i)

  const label = 'rating-star flex h-11 cursor-pointer items-center rounded-control peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-text peer-disabled:cursor-not-allowed peer-disabled:opacity-60'
  const starName = (n: number) => (n === 1 ? '1 star' : `${n} stars`)

  return (
    <Fieldset id={id} legend={legend} hint={hint} error={error} required={required} class={props.class}>
      <div class="flex w-full flex-row-reverse" style={`max-width: ${max * 2.75}rem`}>
        {numbers.map((n) => {
          const starId = `${id}-${n}`

          if (step === 0.5) {
            const halfId = `${id}-${n - 0.5}`

            // Each half is a label that shows one half of the star: the right half for the whole number, the left
            // half for the number minus a half. The star is drawn twice as wide as its label and pushed to the side,
            // and the label cuts off the rest. In the markup the right half comes first, then the left half, so the
            // halves that light up after a chosen one are the ones on its left on screen.
            return (
              <>
                <input
                  type="radio"
                  id={starId}
                  name={name}
                  value={String(n)}
                  checked={n === value}
                  required={required}
                  disabled={disabled}
                  class="peer sr-only"
                />
                <label for={starId} class={`${label} max-w-[1.375rem] min-w-0 flex-1 justify-end overflow-hidden`}>
                  <span class="sr-only">{starName(n)}</span>
                  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" class="h-7 w-[200%] max-w-none shrink-0 fill-current">
                    <path d={starPath} />
                  </svg>
                </label>
                <input
                  type="radio"
                  id={halfId}
                  name={name}
                  value={String(n - 0.5)}
                  checked={n - 0.5 === value}
                  required={required}
                  disabled={disabled}
                  class="peer sr-only"
                />
                <label for={halfId} class={`${label} max-w-[1.375rem] min-w-0 flex-1 justify-start overflow-hidden`}>
                  <span class="sr-only">{starName(n - 0.5)}</span>
                  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" class="h-7 w-[200%] max-w-none shrink-0 fill-current">
                    <path d={starPath} />
                  </svg>
                </label>
              </>
            )
          }

          return (
            <>
              <input
                type="radio"
                id={starId}
                name={name}
                value={String(n)}
                checked={n === value}
                required={required}
                disabled={disabled}
                class="peer sr-only"
              />
              <label for={starId} class={`${label} max-w-11 min-w-0 flex-1 justify-center`}>
                <span class="sr-only">{starName(n)}</span>
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" class="size-7 max-w-full fill-current">
                  <path d={starPath} />
                </svg>
              </label>
            </>
          )
        })}
      </div>
    </Fieldset>
  )
}
