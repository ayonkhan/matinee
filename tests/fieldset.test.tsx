import { describe, expect, it } from 'vitest'
import { Fieldset } from '../src/components/fieldset'

const render = (node: unknown) => String(node)

describe('Fieldset', () => {
  it('groups its children under a legend', () => {
    const html = render(
      <Fieldset id="prefs" legend="Preferences">
        <p>Inside</p>
      </Fieldset>,
    )

    expect(html).toContain('<fieldset')
    expect(html).toContain('<legend')
    expect(html).toContain('Preferences')
    expect(html).toContain('<p>Inside</p>')
  })

  it('shows a hint and points the group at it', () => {
    const html = render(<Fieldset id="prefs" legend="Preferences" hint="Pick any." />)

    expect(html).toContain('Pick any.')
    expect(html).toContain('id="prefs-hint"')
    expect(html).toContain('aria-describedby="prefs-hint"')
  })

  it('shows an error instead of the hint', () => {
    const html = render(<Fieldset id="prefs" legend="Preferences" hint="Pick any." error="Pick one." />)

    expect(html).toContain('Pick one.')
    expect(html).not.toContain('Pick any.')
    expect(html).toContain('aria-describedby="prefs-error"')
  })

  it('has no message area without a hint or error', () => {
    const html = render(<Fieldset id="prefs" legend="Preferences" />)

    expect(html).not.toContain('aria-describedby')
    expect(html).not.toContain('mt-1')
  })

  it('marks a required group', () => {
    expect(render(<Fieldset id="a" legend="A" required />)).toContain('*')
    expect(render(<Fieldset id="a" legend="A" />)).not.toContain('*')
  })

  it('can put the legend on the left and the controls on the right', () => {
    const html = render(
      <Fieldset id="prefs" legend="Preferences" layout="row" hint="Pick any.">
        <p>Inside</p>
      </Fieldset>,
    )

    expect(html).toContain('sm:flex-row')
    expect(html).toContain('Preferences')
    expect(html).toContain('<p>Inside</p>')
    expect(html).toContain('Pick any.')
  })

  it('is a labelled group, not a fieldset, in a row', () => {
    const html = render(<Fieldset id="prefs" legend="Preferences" layout="row" />)

    expect(html).toContain('role="group"')
    expect(html).toContain('aria-labelledby="prefs-legend"')
    expect(html).toContain('id="prefs-legend"')
    expect(html).not.toContain('<fieldset')
    expect(html).not.toContain('<legend')
  })

  it('points a row at its hint, or at its error when there is one', () => {
    expect(render(<Fieldset id="p" legend="P" layout="row" hint="Pick any." />)).toContain('aria-describedby="p-hint"')

    const html = render(<Fieldset id="p" legend="P" layout="row" hint="Pick any." error="Pick one." />)

    expect(html).toContain('aria-describedby="p-error"')
    expect(html).toContain('id="p-error"')
    expect(html).toContain('Pick one.')
  })

  it('keeps the hint on the left of a row even when there is an error', () => {
    const html = render(<Fieldset id="p" legend="P" layout="row" hint="Pick any." error="Pick one." />)

    expect(html).toContain('Pick any.')
  })

  it('marks a required group in a row', () => {
    expect(render(<Fieldset id="a" legend="A" layout="row" required />)).toContain('*')
  })

  it('stays a fieldset with a legend unless it is a row', () => {
    expect(render(<Fieldset id="a" legend="A" />)).toContain('<fieldset')
    expect(render(<Fieldset id="a" legend="A" layout="stacked" />)).toContain('<legend')
  })

  it('adds extra classes', () => {
    expect(render(<Fieldset id="a" legend="A" class="mt-4" />)).toContain('mt-4')
  })

  it('escapes the legend', () => {
    expect(render(<Fieldset id="a" legend={'<script>alert(1)</script>'} />)).not.toContain('<script>')
  })
})
