import { describe, expect, it } from 'vitest'
import { RatingInput } from '../src/components/rating-input'

const render = (node: unknown) => String(node)
const count = (html: string, pattern: RegExp) => (html.match(pattern) ?? []).length

describe('RatingInput', () => {
  it('puts the stars in a fieldset with a legend', () => {
    const html = render(<RatingInput id="r" legend="Your rating" name="rating" />)

    expect(html).toContain('<fieldset')
    expect(html).toContain('Your rating')
  })

  it('has five radio buttons by default, and as many as max says', () => {
    expect(count(render(<RatingInput id="r" legend="R" name="rating" />), /type="radio"/g)).toBe(5)
    expect(count(render(<RatingInput id="r" legend="R" name="rating" max={10} />), /type="radio"/g)).toBe(10)
  })

  it('shares one name and sends the number of the chosen star', () => {
    const html = render(<RatingInput id="r" legend="R" name="rating" />)

    expect(count(html, /name="rating"/g)).toBe(5)
    expect(html).toContain('value="1"')
    expect(html).toContain('value="5"')
  })

  it('gives each star its own id', () => {
    const html = render(<RatingInput id="r" legend="R" name="rating" />)

    expect(html).toContain('id="r-1"')
    expect(html).toContain('id="r-5"')
    expect(html).toContain('for="r-3"')
  })

  it('lists the highest star first, because the row is flipped on screen', () => {
    const html = render(<RatingInput id="r" legend="R" name="rating" />)

    expect(html.indexOf('id="r-5"')).toBeLessThan(html.indexOf('id="r-1"'))
  })

  it('ticks only the chosen star', () => {
    const html = render(<RatingInput id="r" legend="R" name="rating" value={4} />)

    expect(count(html, /\schecked(=""|\s|>)/g)).toBe(1)
    expect(html.indexOf('checked')).toBeGreaterThan(html.indexOf('id="r-4"'))
    expect(html.indexOf('checked')).toBeLessThan(html.indexOf('id="r-3"'))
  })

  it('ticks nothing without a value', () => {
    expect(count(render(<RatingInput id="r" legend="R" name="rating" />), /\schecked/g)).toBe(0)
  })

  it('names each star for screen readers', () => {
    const html = render(<RatingInput id="r" legend="R" name="rating" />)

    expect(html).toContain('1 star<')
    expect(html).toContain('3 stars')
  })

  it('hides the radio buttons and draws the stars with the theme class', () => {
    const html = render(<RatingInput id="r" legend="R" name="rating" />)

    expect(html).toContain('sr-only')
    expect(html).toContain('rating-star')
  })

  it('makes every star easy to tap', () => {
    const html = render(<RatingInput id="r" legend="R" name="rating" />)

    expect(html).toContain('h-11')
    expect(html).toContain('max-w-11')
  })

  it('lets the stars shrink so a long row fits a narrow screen', () => {
    const html = render(<RatingInput id="r" legend="R" name="rating" max={10} />)

    expect(html).toContain('flex-1')
    expect(html).toContain('min-w-0')
    expect(html).toContain('w-full')
  })

  it('stops the row growing past full-size stars', () => {
    expect(render(<RatingInput id="r" legend="R" name="rating" />)).toContain('max-width: 13.75rem')
    expect(render(<RatingInput id="r" legend="R" name="rating" max={10} />)).toContain('max-width: 27.5rem')
  })

  it('can be required, with the star next to the legend', () => {
    const html = render(<RatingInput id="r" legend="R" name="rating" required />)

    expect(count(html, /required/g)).toBe(5)
    expect(html).toContain('*')
  })

  it('can be disabled', () => {
    expect(count(render(<RatingInput id="r" legend="R" name="rating" disabled />), /disabled/g)).toBeGreaterThan(4)
  })

  it('shows a hint, or an error in its place', () => {
    expect(render(<RatingInput id="r" legend="R" name="rating" hint="Tap a star." />)).toContain('Tap a star.')

    const html = render(<RatingInput id="r" legend="R" name="rating" hint="Tap a star." error="Choose one." />)

    expect(html).toContain('Choose one.')
    expect(html).not.toContain('Tap a star.')
  })

  it('adds extra classes', () => {
    expect(render(<RatingInput id="r" legend="R" name="rating" class="mt-4" />)).toContain('mt-4')
  })
})

describe('RatingInput in half steps', () => {
  const half = (extra = {}) => render(<RatingInput id="r" legend="R" name="rating" step={0.5} {...extra} />)

  it('has two radio buttons for every star', () => {
    expect(count(half(), /type="radio"/g)).toBe(10)
    expect(count(half({ max: 10 }), /type="radio"/g)).toBe(20)
  })

  it('keeps whole steps as they were when step is not given', () => {
    const html = render(<RatingInput id="r" legend="R" name="rating" />)

    expect(count(html, /type="radio"/g)).toBe(5)
    expect(html).not.toContain('value="4.5"')
  })

  it('sends the whole number for the right half and the number minus a half for the left half', () => {
    const html = half()

    for (const value of ['0.5', '1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5']) {
      expect(html).toContain(`value="${value}"`)
    }
    expect(count(html, /name="rating"/g)).toBe(10)
  })

  it('gives each half its own id and a label that points at it', () => {
    const html = half()

    expect(html).toContain('id="r-4"')
    expect(html).toContain('id="r-3.5"')
    expect(html).toContain('for="r-4"')
    expect(html).toContain('for="r-3.5"')
    expect(html).toContain('id="r-0.5"')
  })

  it('lists the highest star first, and the right half before the left half of each star', () => {
    const html = half()
    const at = (text: string) => html.indexOf(text)

    expect(at('id="r-5"')).toBeLessThan(at('for="r-5"'))
    expect(at('for="r-5"')).toBeLessThan(at('id="r-4.5"'))
    expect(at('id="r-4.5"')).toBeLessThan(at('for="r-4.5"'))
    expect(at('for="r-4.5"')).toBeLessThan(at('id="r-4"'))
    expect(at('id="r-1"')).toBeLessThan(at('id="r-0.5"'))
  })

  it('ticks only the chosen half', () => {
    const html = half({ value: 3.5 })

    expect(count(html, /\schecked(=""|\s|>)/g)).toBe(1)
    expect(html.indexOf('checked')).toBeGreaterThan(html.indexOf('id="r-3.5"'))
    expect(html.indexOf('checked')).toBeLessThan(html.indexOf('for="r-3.5"'))
  })

  it('ticks a whole star too', () => {
    const html = half({ value: 4 })

    expect(count(html, /\schecked(=""|\s|>)/g)).toBe(1)
    expect(html.indexOf('checked')).toBeGreaterThan(html.indexOf('id="r-4"'))
    expect(html.indexOf('checked')).toBeLessThan(html.indexOf('for="r-4"'))
  })

  it('ticks nothing for a value that is not a whole or a half', () => {
    expect(count(half({ value: 3.7 }), /\schecked/g)).toBe(0)
    expect(count(half(), /\schecked/g)).toBe(0)
  })

  it('names each half for screen readers', () => {
    const html = half()

    expect(html).toContain('0.5 stars')
    expect(html).toContain('1 star<')
    expect(html).toContain('3.5 stars')
    expect(html).toContain('4 stars')
  })

  it('draws each half as one half of the star, from the same theme class', () => {
    const html = half()

    expect(count(html, /rating-star/g)).toBe(10)
    expect(count(html, /justify-end/g)).toBe(5)
    expect(count(html, /justify-start/g)).toBe(5)
    expect(count(html, /w-\[200%\]/g)).toBe(10)
    expect(count(html, /overflow-hidden/g)).toBe(10)
  })

  it('makes every half half as wide as a whole star, and still lets it shrink', () => {
    const html = half({ max: 10 })

    expect(html).toContain('max-w-[1.375rem]')
    expect(html).toContain('min-w-0')
    expect(html).toContain('flex-1')
    expect(html).toContain('h-11')
    expect(html).toContain('max-width: 27.5rem')
  })

  it('can be required and disabled', () => {
    expect(count(half({ required: true }), /required/g)).toBe(10)
    expect(count(half({ disabled: true }), /disabled/g)).toBeGreaterThan(9)
  })
})
