import { Code, Modal } from '../../src'
import { CodeBlock } from '../code-block'

// The buttons that open and close the demos are plain buttons, because they carry data attributes.
const opener =
  'inline-flex min-h-11 pointer-fine:min-h-10 cursor-pointer items-center justify-center rounded-control border border-line px-5 py-3 pointer-fine:px-4 pointer-fine:py-2 font-sans text-base font-semibold text-ink hover:bg-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text'

const primary =
  'inline-flex min-h-11 pointer-fine:min-h-10 cursor-pointer items-center justify-center rounded-control bg-accent px-5 py-3 pointer-fine:px-4 pointer-fine:py-2 font-sans text-base font-semibold text-accent-ink hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text'

export function ModalSection() {
  return (
    <>
      <div class="flex flex-wrap gap-3">
        <button type="button" data-modal-open="docs-modal-basic" class={opener}>
          Open a modal
        </button>
        <button type="button" data-modal-open="docs-modal-answer" class={opener}>
          Open one that must be answered
        </button>
      </div>

      <Modal id="docs-modal-basic" title="Delete this list?">
        <p>Your list and its notes will be gone. This cannot be undone.</p>
        <p>Press the cross, press Escape, or click outside the box to close it.</p>
      </Modal>

      <Modal id="docs-modal-answer" title="We updated our terms" dismissible={false}>
        <p>Please read the updated terms before you go on.</p>
        <p>Escape and a click outside do nothing here. Only the button below closes it.</p>
        <button type="button" data-modal-close class={primary}>
          I agree and continue
        </button>
      </Modal>

      <p class="type-hint">
        A modal opens above the page, traps the keyboard inside the box and makes the page behind it inert, so a visitor
        has to deal with it first. It uses the browser's own dialog, so it needs <Code>modalScript</Code> on the page,
        once. Without the script, a modal that was left open stays on screen as a plain box, a closed one stays hidden,
        and the close button stays out of sight so it is never a dead button.
      </p>
      <CodeBlock
        title="Basic use"
        code={`<Modal id="confirm-delete" title="Delete this list?">
  <p>Your list and its notes will be gone.</p>
</Modal>

<button type="button" data-modal-open="confirm-delete">Delete</button>`}
      />
      <CodeBlock
        title="Add the script once"
        code={`import { raw } from 'hono/html'
import { modalScript } from '@ayonkhan/matinee'

<script>{raw(modalScript)}</script>`}
      />
      <CodeBlock
        title="Open when the page loads"
        code={`<Modal id="welcome" title="Welcome back" open>
  <p>Here is what changed since your last visit.</p>
</Modal>`}
      />
      <CodeBlock
        title="A box that must be answered"
        code={`<Modal id="terms" title="We updated our terms" dismissible={false} open>
  <p>Please read the updated terms before you go on.</p>
  <form method="post" action="/accept-terms">
    <Button type="submit">I agree and continue</Button>
  </form>
</Modal>`}
      />
      <p class="type-hint">
        With <Code>{'dismissible={false}'}</Code> there is no close button, and Escape and a click outside do nothing. If a browser
        closes the box anyway, it opens again at once. The way out is something inside the box: a form that goes to
        another page, or a button with <Code>data-modal-close</Code>. This is a convenience for the visitor. It does not keep anyone
        out of a page, because a visitor can always remove a box from their own browser. A page that must be kept from
        someone has to be refused by the server.
      </p>
      <CodeBlock
        title="Own name for the close button"
        code={`<Modal id="tips" title="Tips" closeLabel="Dismiss tips">
  <p>Press Escape to close.</p>
</Modal>`}
      />
    </>
  )
}
