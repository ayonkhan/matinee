import { Code, List, RadioGroup } from '../../src'
import { CodeBlock } from '../code-block'

export function RadioGroupSection() {
  return (
    <>
      <div class="grid gap-6 sm:grid-cols-2">
        <RadioGroup
          id="layout"
          legend="Layout"
          name="layout"
          value="comfortable"
          hint="You can change this later."
          options={[
            { value: 'comfortable', label: 'Comfortable', hint: 'More space around everything.' },
            { value: 'compact', label: 'Compact', hint: 'Fits more on screen.' },
            { value: 'tiny', label: 'Tiny', disabled: true },
          ]}
        />
        <RadioGroup
          id="visibility"
          legend="Who can see your list"
          name="visibility"
          required
          error="Choose who can see your list."
          options={[
            { value: 'me', label: 'Only me' },
            { value: 'members', label: 'Members' },
            { value: 'everyone', label: 'Everyone' },
          ]}
        />
      </div>
      <List label="Privacy">
        <li class="px-4 py-3">
          <RadioGroup
            id="row-visibility"
            legend="Who can see your list"
            name="row-visibility"
            layout="row"
            value="everyone"
            hint="Private means only approved members."
            options={[
              { value: 'everyone', label: 'Public' },
              { value: 'members', label: 'Private' },
            ]}
          />
        </li>
      </List>
      <p class="type-hint">
        With <Code>layout="row"</Code> the legend and its hint sit on the left and the options on the right, from wider
        screens up. On a phone it stacks as usual.
      </p>
      <CodeBlock
        title="Basic use"
        code={`<RadioGroup
  id="layout"
  legend="Layout"
  name="layout"
  value="comfortable"
  options={[
    { value: 'comfortable', label: 'Comfortable' },
    { value: 'compact', label: 'Compact', hint: 'Fits more on screen.' },
  ]}
/>`}
      />
      <CodeBlock
        title="Legend on the left"
        code={`<RadioGroup id="visibility" legend="Who can see your list" name="visibility" layout="row" options={options} />`}
      />
    </>
  )
}
