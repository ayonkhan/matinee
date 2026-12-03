import { Code, RatingInput } from '../../src'
import { CodeBlock } from '../code-block'

export function RatingInputSection() {
  return (
    <>
      <div class="grid gap-6 sm:grid-cols-2">
        <RatingInput id="rating-basic" legend="Your rating" name="rating-basic" />
        <RatingInput
          id="rating-chosen"
          legend="Your rating"
          name="rating-chosen"
          value={4}
          hint="Tap a star to change it."
        />
        <RatingInput
          id="rating-error"
          legend="Your rating"
          name="rating-error"
          required
          error="Choose a rating to continue."
        />
        <RatingInput id="rating-ten" legend="Out of ten" name="rating-ten" max={10} value={7} />
        <RatingInput id="rating-off" legend="Locked" name="rating-off" value={3} disabled />
        <RatingInput id="rating-half" legend="In half stars" name="rating-half" step={0.5} value={3.5} />
      </div>
      <p class="type-hint">
        Each star is a radio button, so it works without JavaScript and the form sends a whole number from 1 to the
        top.
      </p>
      <CodeBlock
        title="Basic use"
        code={`<RatingInput id="rating" legend="Your rating" name="rating" value={4} />`}
      />
      <p class="type-hint">
        Each star is up to 44px wide and shrinks when there is not enough room, so ten stars still fit on a phone. For
        ten or more, a <Code>Select</Code> is easier to use on a small screen.
      </p>
      <CodeBlock
        title="Out of ten"
        code={`<RatingInput id="score" legend="Score" name="score" max={10} />`}
      />
      <p class="type-hint">
        With <Code>{'step={0.5}'}</Code> each star can be tapped on its left half or its right half, and the form sends a
        number such as 3.5. Each half is its own radio button, so it still works without JavaScript. The row shrinks the
        same way, so a long row still fits a phone.
      </p>
      <CodeBlock
        title="Half stars"
        code={`<RatingInput id="rating" legend="Your rating" name="rating" step={0.5} value={3.5} />`}
      />
    </>
  )
}
