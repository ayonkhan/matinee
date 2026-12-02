import { Code, Link } from '../../src'
import { CodeBlock } from '../code-block'

export function LinkSection() {
  return (
    <>
      <div class="flex flex-col gap-4">
        <p class="type-body">
          Read the <Link href="#link">terms</Link> before you continue.
        </p>
        <p class="type-hint">
          New here? <Link href="#link">Create an account</Link>
        </p>
        <div class="flex flex-wrap items-center gap-x-5">
          <Link href="#link" standalone>
            Send a new code
          </Link>
          <Link href="#link" tone="muted" standalone>
            Use a different email
          </Link>
        </div>
      </div>
      <CodeBlock
        title="In a sentence"
        code={'<p class="type-hint">\n  New here? <Link href="/sign-up">Create an account</Link>\n</p>'}
      />
      <p class="type-hint">
        A link in a sentence takes on the size of the sentence around it, so it is regular body text in a paragraph and
        small text in a hint. A link on its own line is small, with a tap area of 44px on a phone.
      </p>
      <CodeBlock
        title="On its own line"
        code={'<Link href="/sign-in" tone="muted" standalone>\n  Use a different email\n</Link>'}
      />
      <p class="type-hint">
        Use the accent colour for the main link and the muted one for a quieter link beside it. A link goes to another
        page. For something that does an action, such as sending a form, use a <Code>Button</Code>.
      </p>
    </>
  )
}
