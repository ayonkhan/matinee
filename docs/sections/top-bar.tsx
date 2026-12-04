import { TopBar } from '../../src'
import { CodeBlock } from '../code-block'

const barLinks = [
  { label: 'Home', href: '#', current: true },
  { label: 'Browse', href: '#' },
  { label: 'Saved', href: '#' },
  { label: 'People', href: '#' },
]

const barUser = {
  name: 'swift-raven-5065',
  menu: [
    { label: 'Your profile', href: '#' },
    { label: 'Settings', href: '#' },
    { label: 'Sign out', href: '#', post: true },
  ],
}

export function TopBarSection() {
  return (
    <>
      <div class="overflow-hidden rounded-card border border-line">
        <TopBar
          brand={{ name: 'Matinee', href: '#' }}
          links={barLinks}
          action={{ label: 'New', href: '#' }}
          user={barUser}
        />
      </div>
      <p class="type-hint">The account menu opens from the avatar. It is open below.</p>
      <div class="h-72 overflow-hidden rounded-card border border-line">
        <TopBar
          brand={{ name: 'Matinee', href: '#' }}
          links={barLinks}
          action={{ label: 'New', href: '#' }}
          user={{ ...barUser, open: true }}
        />
      </div>
      <p class="type-hint">
        Signed out, the button shows on every screen, and a quieter link such as Sign in sits beside it. The brand name
        can be markup, like a coloured dot.
      </p>
      <div class="overflow-hidden rounded-card border border-line">
        <TopBar
          brand={{ name: 'Matinee', href: '#' }}
          secondary={{ label: 'Sign in', href: '#' }}
          action={{ label: 'Sign up', href: '#' }}
        />
      </div>
      <p class="type-hint">
        Small controls such as a theme button go in controls. They sit before the other items on the right, signed in or
        not. The button below switches this page's theme, like the Theme switch in the sidebar. It shows a sun on a dark page and a moon on a light one.
      </p>
      <div class="overflow-hidden rounded-card border border-line">
        <TopBar
          brand={{ name: 'Matinee', href: '#' }}
          controls={
            <button
              type="button"
              aria-label="Switch theme"
              onclick="document.querySelector('nav[aria-label=Theme] a:not([aria-current])').click()"
              class="inline-flex size-9 cursor-pointer items-center justify-center rounded-control border border-line bg-card text-ink hover:bg-raised"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
                class="hidden [[data-theme=dark]_&]:block"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                class="block [[data-theme=dark]_&]:hidden"
              >
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            </button>
          }
          secondary={{ label: 'Sign in', href: '#' }}
          action={{ label: 'Sign up', href: '#' }}
        />
      </div>
      <CodeBlock
        title="Basic use"
        code={`<TopBar
  brand={{ name: 'Matinee', href: '/' }}
  links={[{ label: 'Home', href: '/', current: true }]}
  action={{ label: 'New', href: '/new' }}
  user={{ name: 'swift-raven-5065', menu: [{ label: 'Settings', href: '/settings' }] }}
/>`}
      />
      <CodeBlock
        title="Signed out"
        code={`<TopBar
  brand={{ name: <>mfdb<span class="text-accent">.</span></>, href: '/' }}
  secondary={{ label: 'Sign in', href: '/sign-in' }}
  action={{ label: 'Sign up', href: '/sign-up' }}
/>`}
      />
      <CodeBlock
        title="With a control"
        code={`<TopBar
  brand={{ name: 'Matinee', href: '/' }}
  controls={<button type="button" aria-label="Switch theme">◐</button>}
  secondary={{ label: 'Sign in', href: '/sign-in' }}
/>`}
      />
      <CodeBlock
        title="For a wider page"
        code={`<TopBar brand={{ name: 'Matinee', href: '/' }} width="wide" />`}
      />
    </>
  )
}
