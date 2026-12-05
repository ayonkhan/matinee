import { controlClasses, describedBy, FieldFrame, type FieldLayout } from './form-parts'

export type FieldProps = {
  id: string
  label: string
  name?: string
  hint?: string
  error?: string
  // stacked is the default. row puts the label on the left and the field on the right from wider screens up.
  layout?: FieldLayout
  type?:
    | 'text'
    | 'email'
    | 'url'
    | 'password'
    | 'search'
    | 'tel'
    | 'number'
    | 'date'
    | 'time'
    | 'datetime-local'
    | 'month'
  value?: string | number
  placeholder?: string
  minlength?: number
  maxlength?: number
  // A pattern the value must match, such as an email address check. Text-like fields only.
  pattern?: string
  // What the browser may fill in, such as "email", "username" or "one-time-code".
  autocomplete?: string
  // The id of a <datalist> whose options the browser offers while typing. Text-like fields only.
  list?: string
  // Puts the cursor in the field when the page loads. Use it on one field per page.
  autofocus?: boolean
  // Which keyboard a phone shows, such as "numeric".
  inputmode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'
  // "none" stops a phone from capitalising the first letter, which suits usernames.
  autocapitalize?: 'none' | 'sentences' | 'words' | 'characters'
  // false turns off the red squiggles under words, which suits usernames and codes.
  spellcheck?: boolean
  // The message inlineErrorsScript shows when the browser's checks fail. Without it the browser's own text is used.
  invalidMessage?: string
  min?: string | number
  max?: string | number
  step?: string | number
  required?: boolean
  readonly?: boolean
  disabled?: boolean
  multiline?: boolean
  rows?: number
  class?: string
}

export function Field(props: FieldProps) {
  const { id, label, hint, error, type = 'text', value, multiline, rows = 3 } = props

  const aria = describedBy(id, hint, error)
  const classes = controlClasses({ error: Boolean(error), readonly: props.readonly, disabled: props.disabled })

  const heading = (
    <label for={id} class="type-label">
      {label}
      {props.required ? (
        <span class="text-danger-text" aria-hidden="true">
          {' '}
          *
        </span>
      ) : null}
    </label>
  )

  return (
    <FieldFrame layout={props.layout} id={id} heading={heading} hint={hint} error={error} class={props.class}>
      {multiline ? (
        <textarea
          id={id}
          name={props.name}
          rows={rows}
          placeholder={props.placeholder}
          minlength={props.minlength}
          maxlength={props.maxlength}
          autocomplete={props.autocomplete}
          autofocus={props.autofocus}
          autocapitalize={props.autocapitalize}
          spellcheck={props.spellcheck}
          data-error={props.invalidMessage}
          required={props.required}
          readonly={props.readonly}
          disabled={props.disabled}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={aria}
          class={classes}
        >
          {value}
        </textarea>
      ) : (
        <input
          id={id}
          name={props.name}
          type={type}
          value={value}
          placeholder={props.placeholder}
          minlength={props.minlength}
          maxlength={props.maxlength}
          pattern={props.pattern}
          list={props.list}
          autocomplete={props.autocomplete}
          autofocus={props.autofocus}
          inputmode={props.inputmode}
          autocapitalize={props.autocapitalize}
          spellcheck={props.spellcheck}
          data-error={props.invalidMessage}
          min={props.min}
          max={props.max}
          step={props.step}
          required={props.required}
          readonly={props.readonly}
          disabled={props.disabled}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={aria}
          class={classes}
        />
      )}
    </FieldFrame>
  )
}
