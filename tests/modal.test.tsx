import { describe, expect, it } from 'vitest'
import { Modal, modalScript } from '../src/components/modal'

const render = (node: unknown) => String(node)

describe('Modal', () => {
  it('is a dialog with its title and content', () => {
    const html = render(
      <Modal id="terms" title="We updated our terms">
        Please read them.
      </Modal>,
    )

    expect(html).toContain('<dialog')
    expect(html).toContain('id="terms"')
    expect(html).toContain('We updated our terms')
    expect(html).toContain('Please read them.')
  })

  it('is named by its title, for a screen reader', () => {
    const html = render(<Modal id="terms" title="Updated">x</Modal>)

    expect(html).toContain('aria-labelledby="terms-title"')
    expect(html).toMatch(/<h2 id="terms-title"[^>]*>Updated<\/h2>/)
  })

  it('is marked for the script', () => {
    expect(render(<Modal id="m" title="T">x</Modal>)).toContain('data-modal')
  })

  it('stays closed unless asked to be open', () => {
    expect(render(<Modal id="m" title="T">x</Modal>)).not.toMatch(/<dialog[^>]*\sopen[\s>=]/)
    expect(render(<Modal id="m" title="T" open>x</Modal>)).toMatch(/<dialog[^>]*\sopen[\s>=]/)
  })

  it('has a close button, named for a screen reader, by default', () => {
    const html = render(<Modal id="m" title="T">x</Modal>)

    expect(html).toContain('data-modal-close')
    expect(html).toContain('aria-label="Close"')
    expect(html).toContain('data-dismissible="true"')
    expect(render(<Modal id="m" title="T" closeLabel="Dismiss">x</Modal>)).toContain('aria-label="Dismiss"')
  })

  it('keeps the close button out of sight until the script runs, so it is never a dead button', () => {
    expect(render(<Modal id="m" title="T">x</Modal>)).toMatch(/data-modal-close[^>]*\bhidden\b/)
  })

  it('has no close button when it cannot be dismissed', () => {
    const html = render(
      <Modal id="m" title="T" dismissible={false}>
        x
      </Modal>,
    )

    expect(html).not.toContain('data-modal-close')
    expect(html).not.toContain('<button')
    expect(html).toContain('data-dismissible="false"')
  })

  it('keeps the padding on an inner box, so a click on the dialog itself is a click on the backdrop', () => {
    const html = render(<Modal id="m" title="T">x</Modal>)

    expect(html).toContain('p-0')
    expect(html).toContain('p-6')
  })

  it('can take the focus itself, so the first link or button does not start out selected', () => {
    expect(render(<Modal id="m" title="T">x</Modal>)).toMatch(/<dialog[^>]*tabindex="-1"/)
  })

  it('shows no outline on the box, because it is not a control', () => {
    expect(render(<Modal id="m" title="T">x</Modal>)).toContain('outline-none')
  })

  it('centres itself and dims the page behind it', () => {
    const html = render(<Modal id="m" title="T">x</Modal>)

    expect(html).toContain('fixed')
    expect(html).toContain('m-auto')
    expect(html).toContain('backdrop:bg-black/60')
  })

  it('adds extra classes', () => {
    expect(render(<Modal id="m" title="T" class="max-w-lg">x</Modal>)).toContain('max-w-lg')
  })

  it('escapes the title, the id, the close label and the content', () => {
    const html = render(
      <Modal id={'"><script>alert(1)</script>'} title={'<b>hi</b>'} closeLabel={'"><script>alert(2)</script>'}>
        {'<script>alert(3)</script>'}
      </Modal>,
    )

    expect(html).not.toContain('<script>')
    expect(html).not.toContain('<b>hi</b>')
  })
})

describe('modalScript', () => {
  it('opens each dialog with the browser\'s own modal, so the keyboard is trapped and the page behind is inert', () => {
    expect(modalScript).toContain('dialog[data-modal]')
    expect(modalScript).toContain('dialog.showModal()')
  })

  it('puts the focus on the box when it opens', () => {
    expect(modalScript).toContain('dialog.showModal();')
    expect(modalScript).toContain('dialog.focus();')
  })

  it('opens a modal that was left open on the page, and one a button asks for', () => {
    expect(modalScript).toContain("dialog.hasAttribute('open')")
    expect(modalScript).toContain('[data-modal-open]')
    expect(modalScript).toContain("opener.addEventListener('click', show)")
  })

  it('shows the close buttons when it runs, and closes the box when one is pressed', () => {
    expect(modalScript).toContain('button.hidden = false')
    expect(modalScript).toContain("button.addEventListener('click', leave)")
    expect(modalScript).toContain('dialog.close()')
  })

  it('closes on a click on the backdrop only for a dismissible modal', () => {
    expect(modalScript).toContain('event.target === dialog')
    expect(modalScript).toContain("getAttribute('data-dismissible') !== 'false'")
  })

  it('ignores Escape for a modal that must be answered, and opens it again if a browser closes it anyway', () => {
    expect(modalScript).toContain("addEventListener('cancel'")
    expect(modalScript).toContain('event.preventDefault()')
    expect(modalScript).toContain('if (!dismissible && !leaving) show()')
  })

  it('stops the page behind from scrolling, and lets it scroll again', () => {
    expect(modalScript).toContain("document.documentElement.style.overflow = 'hidden'")
    expect(modalScript).toContain("document.documentElement.style.overflow = ''")
  })

  it('stores and sends nothing', () => {
    expect(modalScript).not.toContain('localStorage')
    expect(modalScript).not.toContain('sessionStorage')
    expect(modalScript).not.toContain('document.cookie')
    expect(modalScript).not.toContain('fetch(')
  })

  it('has no angle bracket, so it is safe inside a script tag', () => {
    expect(modalScript).not.toContain('<')
  })
})
