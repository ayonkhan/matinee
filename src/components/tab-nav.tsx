export type TabNavItem = {
  label: string
  href: string
}

export type TabNavProps = {
  // The name a screen reader gives the navigation, such as "Project".
  label: string
  items: TabNavItem[]
  // The href of the item for the page being shown.
  current: string
  class?: string
}

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text'

// Links styled as tabs, for a group of related pages. Each tab is its own page, so these are real links
// and nothing needs a script. On a narrow screen the row scrolls sideways instead of wrapping.
export function TabNav(props: TabNavProps) {
  return (
    <nav
      aria-label={props.label}
      class={['flex gap-1 overflow-x-auto overflow-y-hidden border-b border-line', props.class ?? ''].filter(Boolean).join(' ')}
    >
      {props.items.map((item) => {
        const active = item.href === props.current

        return (
          <a
            href={item.href}
            aria-current={active ? 'page' : undefined}
            class={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap border-b-2 px-3 font-sans text-sm font-medium no-underline pointer-fine:min-h-10 ${focus} ${
              active ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}
