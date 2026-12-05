import { Code, SectionNav } from '../../src'
import { CodeBlock } from '../code-block'

export function SectionNavSection() {
  return (
    <>
      <div class="flex max-w-xs flex-col gap-8">
        <SectionNav
          links={[
            { label: 'What we collect', href: '#' },
            { label: 'What others can see', href: '#' },
            { label: 'Cookies', href: '#' },
          ]}
        />
        <SectionNav
          title="Contents"
          links={[
            { label: 'Overview', href: '#' },
            { label: 'Details', href: '#' },
          ]}
          more={[{ label: 'Terms of Service', href: '#' }]}
        />
      </div>
      <p class="type-hint">
        Every link is a real link to a part of the same page, so it works without JavaScript. Give each part an <Code>id</Code> that
        matches its link. The links under the line go to other pages. The page decides the width and where the list
        sits, so on a wide screen it can stand beside the text.
      </p>
      <CodeBlock
        title="Basic use"
        code={`<SectionNav
  links={[
    { label: 'What we collect', href: '#collect' },
    { label: 'Cookies', href: '#cookies' },
  ]}
/>`}
      />
      <p class="type-hint">
        On a long page the list should stay in view while the text scrolls, so a reader can jump from one part to the
        next without going back to the top. Put it beside the text and make it sticky, using the{' '}
        <Code>class</Code> the page already passes. Add <Code>items-start</Code> to the row that holds both, or the list
        stretches to the height of the text and cannot stick.
      </p>
      <CodeBlock
        title="Beside the text, staying in view"
        code={`<div class="flex flex-wrap items-start gap-x-12 gap-y-8">
  <SectionNav
    links={[{ label: 'Cookies', href: '#cookies' }]}
    class="w-full lg:sticky lg:top-6 lg:w-52 lg:shrink-0"
  />
  <article class="min-w-0 max-w-3xl flex-1">...</article>
</div>`}
      />
      <CodeBlock
        title="With a link to another page"
        code={`<SectionNav
  links={[{ label: 'Cookies', href: '#cookies' }]}
  more={[{ label: 'Terms of Service', href: '/terms' }]}
  class="lg:w-52 lg:shrink-0"
/>`}
      />
    </>
  )
}
