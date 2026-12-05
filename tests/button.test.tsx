import { describe, expect, it } from 'vitest'
import { Button } from '../src/components/button'

const render = (node: unknown) => String(node)

describe('Button', () => {
  it('renders a button element by default', () => {
    const html = render(<Button>Save</Button>)

    expect(html).toContain('<button')
    expect(html).toContain('type="button"')
    expect(html).toContain('Save')
  })

  it('renders a link when it has an href', () => {
    const html = render(<Button href="/items/new">Add item</Button>)

    expect(html).toContain('<a ')
    expect(html).toContain('href="/items/new"')
    expect(html).not.toContain('<button')
  })

  it('uses the primary style unless told otherwise', () => {
    expect(render(<Button>Save</Button>)).toContain('bg-accent')
    expect(render(<Button variant="danger">Delete</Button>)).toContain('bg-danger')
    expect(render(<Button variant="secondary">Cancel</Button>)).toContain('border-line')
  })

  it('sends its name and value, so a form can tell two submit buttons apart', () => {
    const html = render(
      <Button type="submit" name="step" value="test">
        Test
      </Button>,
    )

    expect(html).toContain('name="step"')
    expect(html).toContain('value="test"')
    expect(render(<Button>Save</Button>)).not.toContain('name=')
  })

  it('can have an id', () => {
    expect(render(<Button id="go">Go</Button>)).toContain('id="go"')
    expect(render(<Button id="go" href="/x">Go</Button>)).toContain('id="go"')
    expect(render(<Button>Go</Button>)).not.toContain('id=')
  })

  it('can submit a form', () => {
    expect(render(<Button type="submit">Save</Button>)).toContain('type="submit"')
  })

  it('turns a link into a disabled button when disabled', () => {
    const html = render(
      <Button href="/items/new" disabled>
        Add item
      </Button>,
    )

    expect(html).toContain('<button')
    expect(html).toContain('disabled')
    expect(html).not.toContain('href=')
  })

  it('stretches to full width and accepts extra classes', () => {
    const html = render(
      <Button fullWidth class="mt-4">
        Save
      </Button>,
    )

    expect(html).toContain('w-full')
    expect(html).toContain('mt-4')
  })

  it('shows a pointer cursor and hover feedback when it can be clicked', () => {
    const html = render(<Button>Save</Button>)

    expect(html).toContain('cursor-pointer')
    expect(html).toContain('hover:brightness-110')
  })

  it('shows no hover feedback and a blocked cursor when disabled', () => {
    const html = render(<Button disabled>Save</Button>)

    expect(html).toContain('cursor-not-allowed')
    expect(html).not.toContain('cursor-pointer')
    expect(html).not.toContain('hover:')
  })

  it('can look like a link and still be a button', () => {
    const html = render(<Button variant="link" type="submit">Send a new code</Button>)

    expect(html).toContain('<button')
    expect(html).toContain('type="submit"')
    expect(html).toContain('text-accent-text')
    expect(html).toContain('hover:underline')
    expect(html).not.toContain('bg-accent')
    expect(html).not.toContain('px-5')
  })

  it('is tighter with a mouse or trackpad, and keeps its full size for a finger', () => {
    for (const variant of ['primary', 'secondary', 'danger'] as const) {
      const html = render(<Button variant={variant}>Go</Button>)

      expect(html).toContain('min-h-11')
      expect(html).toContain('py-3')
      expect(html).toContain('pointer-fine:min-h-10')
      expect(html).toContain('pointer-fine:py-2')
      expect(html).toContain('pointer-fine:px-4')
    }
  })

  it('has softly rounded corners, or fully rounded ones as a pill', () => {
    expect(render(<Button>Save</Button>)).toContain('rounded-control')
    expect(render(<Button>Save</Button>)).not.toContain('rounded-full')

    const html = render(<Button pill>Save</Button>)

    expect(html).toContain('rounded-full')
    expect(html).not.toContain('rounded-control')
  })

  it('can submit a form elsewhere on the page', () => {
    const html = render(<Button type="submit" form="settings">Save</Button>)

    expect(html).toContain('form="settings"')
    expect(render(<Button type="submit">Save</Button>)).not.toContain('form=')
  })

  it('keeps a link-style button at least 44px tall on a phone, so it is easy to tap', () => {
    const html = render(<Button variant="link">Send a new code</Button>)

    expect(html).toContain('min-h-11')
    expect(html).toContain('pointer-fine:min-h-9')
  })

  it('gives a link-style button the small text of a standalone link', () => {
    const html = render(<Button variant="link">Send a new code</Button>)

    expect(html).toContain('text-sm')
    expect(html).not.toContain('text-base')
    expect(html).not.toContain('px-1')
  })

  it('keeps normal text size on the solid and outlined buttons', () => {
    expect(render(<Button>Save</Button>)).toContain('text-base')
    expect(render(<Button variant="secondary">Save</Button>)).toContain('text-base')
  })

  it('shows no hover feedback on a disabled link-style button', () => {
    const html = render(<Button variant="link" disabled>Send a new code</Button>)

    expect(html).toContain('cursor-not-allowed')
    expect(html).not.toContain('hover:')
  })
})
