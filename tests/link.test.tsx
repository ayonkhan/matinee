import { describe, expect, it } from 'vitest'
import { Link } from '../src/components/link'

const render = (node: unknown) => String(node)

describe('Link', () => {
  it('renders a link with its text', () => {
    const html = render(<Link href="/sign-in">Sign in</Link>)

    expect(html).toContain('<a ')
    expect(html).toContain('href="/sign-in"')
    expect(html).toContain('Sign in')
  })

  it('uses the accent colour unless told otherwise', () => {
    expect(render(<Link href="/a">A</Link>)).toContain('text-accent-text')
    expect(render(<Link href="/a" tone="muted">A</Link>)).toContain('text-muted')
    expect(render(<Link href="/a" tone="muted">A</Link>)).not.toContain('text-accent-text')
  })

  it('underlines on hover, and a muted link also turns brighter', () => {
    expect(render(<Link href="/a">A</Link>)).toContain('hover:underline')
    expect(render(<Link href="/a" tone="muted">A</Link>)).toContain('hover:text-ink')
  })

  it('takes on the size of its sentence unless it stands alone', () => {
    const html = render(<Link href="/a">A</Link>)

    expect(html).not.toContain('text-sm')
    expect(html).not.toContain('min-h-11')
    expect(html).not.toContain('inline-flex')
  })

  it('is small and easy to tap when it stands alone', () => {
    const html = render(<Link href="/a" standalone>A</Link>)

    expect(html).toContain('text-sm')
    expect(html).toContain('font-medium')
    expect(html).toContain('min-h-11')
    expect(html).toContain('pointer-fine:min-h-9')
  })

  it('has a visible focus outline', () => {
    expect(render(<Link href="/a">A</Link>)).toContain('focus-visible:outline-2')
  })

  it('adds extra classes', () => {
    expect(render(<Link href="/a" class="mt-4">A</Link>)).toContain('mt-4')
  })
})
