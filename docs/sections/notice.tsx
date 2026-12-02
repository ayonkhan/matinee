import { Code, Notice } from '../../src'
import { CodeBlock } from '../code-block'

export function NoticeSection() {
  return (
    <>
      <div class="flex max-w-xl flex-col gap-3">
        <Notice>Your list is private until you share it.</Notice>
        <Notice tone="accent" title="Saved">
          Your changes are live.
        </Notice>
        <Notice tone="danger" title="Could not save">
          Check the highlighted fields and try again.
        </Notice>
      </div>
      <CodeBlock
        title="Basic use"
        code={`<Notice tone="accent" title="Saved">Your changes are live.</Notice>`}
      />
      <CodeBlock
        title="An error"
        code={`<Notice tone="danger" title="Could not save">Check the highlighted fields and try again.</Notice>`}
      />

      <div class="flex max-w-xl flex-col gap-3">
        <Notice tone="accent" dismissible>
          Your settings are saved. Press the cross to close this message.
        </Notice>
      </div>
      <p class="type-hint">
        Add <Code>dismissible</Code> for a close button, and <Code>autoClose</Code> for a number of seconds after which
        the notice closes by itself. Both need <Code>noticeScript</Code> on the page, once. The button stays out of
        sight until the script runs, so without JavaScript the notice simply stays. The timer waits while the pointer is
        over the notice or something inside it has focus, and a danger notice never closes by itself. The notice fades
        out, or disappears at once for a visitor whose device asks for less motion.
      </p>
      <CodeBlock
        title="A close button"
        code={`<Notice tone="accent" dismissible>Your settings are saved.</Notice>`}
      />
      <CodeBlock
        title="Closes by itself after 8 seconds"
        code={`<Notice tone="accent" dismissible autoClose={8}>Your settings are saved.</Notice>`}
      />
      <CodeBlock
        title="Add the script once"
        code={`import { raw } from 'hono/html'
import { noticeScript } from '@ayonkhan/matinee'

<script>{raw(noticeScript)}</script>`}
      />
      <CodeBlock
        title="Own name for the close button"
        code={`<Notice dismissible closeLabel="Dismiss">Your list is private until you share it.</Notice>`}
      />
    </>
  )
}
