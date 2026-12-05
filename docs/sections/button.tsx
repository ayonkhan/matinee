import { Button, Code } from '../../src'
import { CodeBlock } from '../code-block'

export function ButtonSection() {
  return (
    <>
      <div class="flex flex-wrap items-center gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="link">Link style</Button>
        <Button disabled>Disabled</Button>
        <Button href="#">As a link</Button>
      </div>
      <div class="max-w-sm">
        <Button fullWidth>Full width</Button>
      </div>
      <p class="type-hint">
        On a phone or tablet a button is 48px tall, so it is easy to tap. With a mouse or trackpad it is about 40px, and
        text fields and dropdowns shrink with it. The size follows the kind of pointer, not the width of the window, so
        to see the phone size on a computer, use your browser's device mode.
      </p>
      <CodeBlock title="Basic use" code={'<Button type="submit">Save</Button>'} />
      <p class="type-hint">
        A button can submit a form somewhere else on the page with <Code>form</Code>, and <Code>pill</Code> gives it
        fully rounded ends for use inside a rounded bar.
      </p>
      <p class="type-hint">
        With two submit buttons in one form, give each a <Code>name</Code> and a <Code>value</Code>. The form sends the
        pair of the button that was pressed. Give a button an <Code>id</Code> when a script or a label needs to find it.
      </p>
      <CodeBlock
        title="Tell two buttons apart"
        code={'<Button type="submit" name="step" value="review">Review</Button>\n<Button type="submit" name="step" value="test" variant="secondary">\n  Send a test\n</Button>'}
      />
      <CodeBlock
        title="Submit a form elsewhere, as a pill"
        code={'<Button type="submit" form="settings" pill>\n  Save\n</Button>'}
      />
      <p class="type-hint">
        The link style is for a small action inside a form, such as sending a new code. It is still a button, so it can
        submit a form. To go to another page, use a <Code>Link</Code> instead.
      </p>
      <CodeBlock
        title="Link style"
        code={'<Button variant="link" type="submit">\n  Send a new code\n</Button>'}
      />
      <CodeBlock
        title="As a link, full width"
        code={'<Button href="/items/new" fullWidth>\n  Add item\n</Button>'}
      />
    </>
  )
}
