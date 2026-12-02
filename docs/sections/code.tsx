import { Code } from '../../src'
import { CodeBlock } from '../code-block'

export function CodeSection() {
  return (
    <>
      <p class="type-body">
        Add <Code>layout="row"</Code> to put the label beside the field, and <Code>inlineErrorsScript</Code> to show
        errors under it.
      </p>
      <p class="type-hint">
        For a short piece of code inside a sentence, such as a prop, a file name, a script or a value. It is set in
        a monospace font on a soft background, so it stands out in body text and in a hint. For a longer piece, or one
        that someone will copy, use a CopyBlock.
      </p>
      <CodeBlock
        title="In a sentence"
        code={`<p>
  Add <Code>layout="row"</Code> to put the label beside the field.
</p>`}
      />
      <p class="type-hint">
        JSX drops a space that sits next to a line break and an element. When a sentence is long enough to wrap in your
        editor, keep a Code and the word beside it on the same line, or write the space as a string.
      </p>
      <CodeBlock
        title="Keep the space"
        code={`<p>
  Add <Code>layout="row"</Code>{' '}
  to put the label beside the field.
</p>`}
      />
    </>
  )
}
