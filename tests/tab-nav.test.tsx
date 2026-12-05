import { describe, expect, it } from 'vitest'
import { TabNav } from '../src/components/tab-nav'

const render = (node: unknown) => String(node)

const ITEMS = [
  { label: 'Users', href: '/admin/users' },
  { label: 'Images', href: '/admin/images' },
]

describe('TabNav', () => {
  it('renders a named navigation with one link for each item, in order', () => {
    const html = render(<TabNav label="Administrator" items={ITEMS} current="/admin/users" />)

    expect(html).toContain('<nav')
    expect(html).toContain('aria-label="Administrator"')
    expect(html.match(/<a /g)).toHaveLength(2)
    expect(html.indexOf('Users')).toBeLessThan(html.indexOf('Images'))
    expect(html).toContain('href="/admin/images"')
  })

  it('marks only the current page for screen readers, and underlines it', () => {
    const html = render(<TabNav label="Administrator" items={ITEMS} current="/admin/images" />)

    expect(html.match(/aria-current="page"/g)).toHaveLength(1)
    expect(html).toMatch(/<a[^>]*aria-current="page"[^>]*>\s*Images/)
    expect(html.match(/border-accent/g)).toHaveLength(1)
  })

  it('marks nothing when no item matches', () => {
    expect(render(<TabNav label="Administrator" items={ITEMS} current="/elsewhere" />)).not.toContain('aria-current')
  })

  it('scrolls sideways on a narrow screen instead of wrapping', () => {
    const html = render(<TabNav label="Administrator" items={ITEMS} current="/admin/users" />)

    expect(html).toContain('overflow-x-auto')
    expect(html).toContain('whitespace-nowrap')
  })
})
