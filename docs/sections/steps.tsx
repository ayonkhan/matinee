import { Code, Steps } from '../../src'
import { CodeBlock } from '../code-block'

const STEPS = ['Account', 'Details', 'Confirm']

export function StepsSection() {
  return (
    <>
      <div class="flex flex-col gap-6">
        <Steps label="Sign up, step 1 of 3" steps={STEPS} current={1} />
        <Steps label="Sign up, step 2 of 3" steps={STEPS} current={2} />
        <Steps label="Sign up, step 3 of 3" steps={STEPS} current={3} />
        <p class="type-hint">
          The steps before the current one show a tick. Pass the current step as a number, counting from 1.
        </p>
      </div>
      <p class="type-hint">
        Steps only shows the place in a flow. It does not move anyone, because each step is usually its own page. A
        screen reader hears the list with its <Code>label</Code>, the name of every step, and which one is current.
      </p>
      <CodeBlock
        title="Basic use"
        code={`<Steps label="Sign up" steps={['Account', 'Details', 'Confirm']} current={2} />`}
      />
    </>
  )
}
