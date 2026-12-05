import type { PropsWithChildren } from 'hono/jsx'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'link'

export type ButtonProps = PropsWithChildren<{
  variant?: ButtonVariant
  href?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  fullWidth?: boolean
  // Fully rounded ends, to sit inside a rounded bar.
  pill?: boolean
  // The id of a form elsewhere on the page that this button submits.
  form?: string
  // Sent with the form when this button is the one pressed. Use them to tell two submit buttons apart.
  name?: string
  value?: string
  // For a script that looks the button up, or a label that points at it.
  id?: string
  class?: string
}>

const base =
  'inline-flex items-center justify-center gap-2 font-sans no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text'

// The solid and outlined buttons share a roomy box. With a mouse or trackpad it is tighter, because a
// pointer does not need a finger-sized target.
const box =
  'min-h-11 px-5 py-3 text-base font-semibold pointer-fine:min-h-10 pointer-fine:px-4 pointer-fine:py-2'

// A link-style button is just text, with the same small size as a standalone Link.
const linkBox = 'min-h-11 text-sm font-medium text-accent-text pointer-fine:min-h-9'

const variants: Record<ButtonVariant, string> = {
  primary: `${box} bg-accent text-accent-ink`,
  secondary: `${box} border border-line font-medium text-ink`,
  danger: `${box} bg-danger text-white`,
  link: linkBox,
}

// Hover feedback is only for buttons that can be clicked.
const hovers: Record<ButtonVariant, string> = {
  primary: 'hover:brightness-110',
  secondary: 'hover:bg-raised',
  danger: 'hover:brightness-110',
  link: 'hover:underline',
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', href, type = 'button', disabled, fullWidth, pill, form, children } = props

  const classes = [
    base,
    pill ? 'rounded-full' : 'rounded-control',
    variants[variant],
    disabled ? 'cursor-not-allowed opacity-60' : `cursor-pointer ${hovers[variant]}`,
    fullWidth ? 'w-full' : '',
    props.class ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  // A link looks like a button, so something that goes to another page stays a real link.
  if (href && !disabled) {
    return (
      <a id={props.id} href={href} class={classes}>
        {children}
      </a>
    )
  }

  return (
    <button id={props.id} type={type} name={props.name} value={props.value} form={form} disabled={disabled} class={classes}>
      {children}
    </button>
  )
}
