import { describe, expect, it } from 'vitest'
import { Steps } from '../src/components/steps'

const render = (node: unknown) => String(node)

const STEPS = ['Account', 'Details', 'Confirm']

describe('Steps', () => {
  it('renders an ordered list named by its label, with one item for each step in order', () => {
    const html = render(<Steps label="Sign up" steps={STEPS} current={1} />)

    expect(html).toContain('<ol')
    expect(html).toContain('aria-label="Sign up"')
    expect(html.match(/<li/g)).toHaveLength(3)
    expect(html.indexOf('Account')).toBeLessThan(html.indexOf('Details'))
    expect(html.indexOf('Details')).toBeLessThan(html.indexOf('Confirm'))
  })

  it('marks only the current step for screen readers', () => {
    const html = render(<Steps label="Sign up" steps={STEPS} current={2} />)

    expect(html.match(/aria-current="step"/g)).toHaveLength(1)
    expect(html).toMatch(/<li[^>]*aria-current="step"[^>]*>[\s\S]*?Details/)
  })

  it('fills the circle of the current step, and leaves the later ones outlined', () => {
    const html = render(<Steps label="Sign up" steps={STEPS} current={1} />)

    expect(html.match(/bg-accent /g)).toHaveLength(1)
    expect(html.match(/border-line/g)).toHaveLength(2)
  })

  it('shows a tick for each step before the current one, and says it is completed', () => {
    const html = render(<Steps label="Sign up" steps={STEPS} current={3} />)

    expect(html.match(/<svg/g)).toHaveLength(2)
    expect(html.match(/\(completed\)/g)).toHaveLength(2)
  })

  it('shows the number for the current step and the later ones, never for a finished one', () => {
    const html = render(<Steps label="Sign up" steps={STEPS} current={2} />)

    expect(html).not.toMatch(/>1<\/span>/)
    expect(html).toMatch(/>2<\/span>/)
    expect(html).toMatch(/>3<\/span>/)
  })

  it('shows no tick and no completed text on the first step', () => {
    const html = render(<Steps label="Sign up" steps={STEPS} current={1} />)

    expect(html).not.toContain('<svg')
    expect(html).not.toContain('completed')
  })

  it('puts a line between steps and none after the last, coloured for the ones that are done', () => {
    const html = render(<Steps label="Sign up" steps={STEPS} current={2} />)

    expect(html.match(/h-px/g)).toHaveLength(2)
    expect(html.match(/h-px w-4 sm:w-7 bg-accent/g)).toHaveLength(1)
    expect(html.match(/h-px w-4 sm:w-7 bg-line/g)).toHaveLength(1)
  })

  it('hides the circles and lines from screen readers, which hear the names instead', () => {
    const html = render(<Steps label="Sign up" steps={STEPS} current={1} />)

    expect(html.match(/aria-hidden="true"/g)).toHaveLength(3 + 2)
  })

  it('needs no line for a single step', () => {
    const html = render(<Steps label="Sign up" steps={['Confirm']} current={1} />)

    expect(html).not.toContain('h-px')
  })

  it('lets the row wrap on a narrow screen instead of running off it', () => {
    expect(render(<Steps label="x" steps={STEPS} current={1} />)).toContain('flex-wrap')
  })

  it('has a current step only when the number is inside the list', () => {
    expect(render(<Steps label="x" steps={STEPS} current={0} />)).not.toContain('aria-current')
    expect(render(<Steps label="x" steps={STEPS} current={4} />)).not.toContain('aria-current')
  })

  it('escapes the names of the steps', () => {
    const html = render(<Steps label="x" steps={['<b>Account</b>']} current={1} />)

    expect(html).not.toContain('<b>')
    expect(html).toContain('&lt;b&gt;')
  })

  it('adds the class it is given', () => {
    expect(render(<Steps label="x" steps={STEPS} current={1} class="mb-6" />)).toContain('mb-6')
  })
})
