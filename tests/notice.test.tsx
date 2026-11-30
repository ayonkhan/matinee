import { describe, expect, it } from 'vitest'
import { Notice, noticeScript } from '../src/components/notice'

const render = (node: unknown) => String(node)

describe('Notice', () => {
  it('renders its message', () => {
    expect(render(<Notice>Settings saved.</Notice>)).toContain('Settings saved.')
  })

  it('shows a title when given one', () => {
    const html = render(<Notice title="Saved">Your changes are live.</Notice>)

    expect(html).toContain('Saved')
    expect(html).toContain('font-semibold')
  })

  it('has no title element without one', () => {
    expect(render(<Notice>x</Notice>)).not.toContain('font-semibold')
  })

  it('is neutral by default and announces politely', () => {
    const html = render(<Notice>x</Notice>)

    expect(html).toContain('bg-sunken')
    expect(html).toContain('role="status"')
  })

  it('changes colours with tone', () => {
    expect(render(<Notice tone="accent">x</Notice>)).toContain('bg-accent/15')
    expect(render(<Notice tone="danger">x</Notice>)).toContain('bg-danger/10')
  })

  it('announces errors as alerts', () => {
    expect(render(<Notice tone="danger">x</Notice>)).toContain('role="alert"')
    expect(render(<Notice tone="accent">x</Notice>)).toContain('role="status"')
  })

  it('adds extra classes', () => {
    expect(render(<Notice class="mt-4">x</Notice>)).toContain('mt-4')
  })

  it('escapes the title and message', () => {
    const html = render(<Notice title={'<b>hi</b>'}>{'<script>alert(1)</script>'}</Notice>)

    expect(html).not.toContain('<script>')
    expect(html).not.toContain('<b>hi</b>')
  })
})

describe('Notice that can be closed', () => {
  it('has no close button unless asked, and the markup is as before', () => {
    const html = render(<Notice>x</Notice>)

    expect(html).not.toContain('data-notice')
    expect(html).not.toContain('<button')
  })

  it('has a close button, named for a screen reader, when dismissible', () => {
    const html = render(<Notice dismissible>x</Notice>)

    expect(html).toContain('data-notice-close')
    expect(html).toContain('aria-label="Close message"')
    expect(render(<Notice dismissible closeLabel="Dismiss">x</Notice>)).toContain('aria-label="Dismiss"')
  })

  it('keeps the close button out of sight until the script runs, so it is never a dead button', () => {
    expect(render(<Notice dismissible>x</Notice>)).toMatch(/data-notice-close[^>]*\bhidden\b/)
  })

  it('marks the notice for the script, and keeps its role and text', () => {
    const html = render(
      <Notice dismissible tone="accent" title="Saved">
        Your changes are live.
      </Notice>,
    )

    expect(html).toContain('data-notice')
    expect(html).toContain('role="status"')
    expect(html).toContain('Saved')
    expect(html).toContain('Your changes are live.')
  })

  it('closes by itself after the number of seconds given', () => {
    expect(render(<Notice dismissible autoClose={8}>x</Notice>)).toContain('data-auto-close="8"')
    expect(render(<Notice dismissible tone="accent" autoClose={5}>x</Notice>)).toContain('data-auto-close="5"')
  })

  it('never closes an error by itself', () => {
    const html = render(
      <Notice dismissible tone="danger" autoClose={8}>
        x
      </Notice>,
    )

    expect(html).not.toContain('data-auto-close')
    expect(html).toContain('role="alert"')
    expect(html).toContain('data-notice-close')
  })

  it('stays open when the time is zero or less', () => {
    expect(render(<Notice dismissible autoClose={0}>x</Notice>)).not.toContain('data-auto-close')
    expect(render(<Notice dismissible autoClose={-3}>x</Notice>)).not.toContain('data-auto-close')
  })

  it('ignores autoClose without dismissible, because there is nothing for the script to find', () => {
    const html = render(<Notice autoClose={8}>x</Notice>)

    expect(html).not.toContain('data-auto-close')
    expect(html).not.toContain('data-notice')
  })

  it('escapes the close label', () => {
    const html = render(
      <Notice dismissible closeLabel={'"><script>alert(1)</script>'}>
        x
      </Notice>,
    )

    expect(html).not.toContain('<script>')
  })
})

describe('noticeScript', () => {
  it('shows the close button when it runs, and closes the notice when it is pressed', () => {
    expect(noticeScript).toContain('[data-notice]')
    expect(noticeScript).toContain('button.hidden = false')
    expect(noticeScript).toContain("button.addEventListener('click', close)")
    expect(noticeScript).toContain('notice.hidden = true')
  })

  it('reads the time from the notice, and waits while the pointer is over it or it has focus', () => {
    expect(noticeScript).toContain("'data-auto-close'")
    expect(noticeScript).toContain('mouseenter')
    expect(noticeScript).toContain('focusin')
  })

  it('closes at once for a visitor who asked for less motion', () => {
    expect(noticeScript).toContain('prefers-reduced-motion: reduce')
  })

  it('stores nothing and sends nothing', () => {
    expect(noticeScript).not.toContain('localStorage')
    expect(noticeScript).not.toContain('document.cookie')
    expect(noticeScript).not.toContain('fetch(')
  })

  it('is plain code, with no markup in it', () => {
    expect(noticeScript).not.toContain('<')
  })
})
