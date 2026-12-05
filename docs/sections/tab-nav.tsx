import { Code, TabNav } from '../../src'
import { CodeBlock } from '../code-block'

const ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Activity', href: '#activity' },
  { label: 'Members', href: '#members' },
  { label: 'Settings', href: '#settings' },
]

export function TabNavSection() {
  return (
    <>
      <TabNav label="Project" items={ITEMS} current="#activity" />
      <p class="type-hint">
        TabNav is a row of links for a group of related pages. Each tab is its own page, so the page passes the{' '}
        <Code>href</Code> of the one being shown as <Code>current</Code>. On a narrow screen the row scrolls sideways.
      </p>
      <CodeBlock
        title="Basic use"
        code={`<TabNav
  label="Project"
  items={[
    { label: 'Overview', href: '/project' },
    { label: 'Activity', href: '/project/activity' },
  ]}
  current="/project"
/>`}
      />
    </>
  )
}
