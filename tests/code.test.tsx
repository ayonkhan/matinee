import { describe, expect, it } from 'vitest'
import { Code } from '../src/components/code'

const render = (node: unknown) => String(node)

describe('Code', () => {
  it('is a code element with its text', () => {
    const html = render(<Code>layout="row"</Code>)

    expect(html).toMatch(/^<code[^>]*>layout=&quot;row&quot;<\/code>$/)
  })

  it('uses the code type style, and a soft background to set it apart from the text around it', () => {
    const html = render(<Code>x</Code>)

    expect(html).toContain('type-code')
    expect(html).toContain('bg-sunken')
    expect(html).toContain('rounded-control')
  })

  it('adds extra classes', () => {
    expect(render(<Code class="ml-2">x</Code>)).toContain('ml-2')
  })

  it('escapes its text', () => {
    const html = render(<Code>{'<script>alert(1)</script>'}</Code>)

    expect(html).not.toContain('<script>')
    expect(html).toContain('&lt;script&gt;')
  })
})
