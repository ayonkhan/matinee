import type { PropsWithChildren } from 'hono/jsx'

export type ModalProps = PropsWithChildren<{
  // Tells modals apart, and names the box for a screen reader together with the title. A button with
  // data-modal-open="the id" opens it.
  id: string
  // The heading of the box.
  title: string
  // Open when the page loads. Without JavaScript the box simply stays on screen as it is.
  open?: boolean
  // A dismissible modal has a close button, and also closes with Escape and a click outside it. Turn it off for a
  // box that must be answered: it can then only be left through something inside it, such as a form that goes to another
  // page, or a button with data-modal-close. It is on by default.
  dismissible?: boolean
  // The name a screen reader gives the close button.
  closeLabel?: string
  class?: string
}>

// Turns each modal into a true modal and wires up what opens and closes it. A true modal traps the keyboard inside
// the box, makes the page behind it inert, and puts the box above everything else. The focus starts on the box. Pages that open one at load, or
// have a button with data-modal-open="the id", need this on the page once, in a script tag, however many modals there are.
// Without it, a modal that was left open stays visible as a plain box, and the close button stays out of sight so it is
// never a dead button.
// A modal that is not dismissible ignores Escape, and if a browser closes it anyway, it opens again at once. The only
// way out is a button inside it with data-modal-close, or leaving the page. The script only opens and closes the box.
// Nothing is stored or sent.
export const modalScript = `
document.querySelectorAll('dialog[data-modal]').forEach(function (dialog) {
  var dismissible = dialog.getAttribute('data-dismissible') !== 'false';
  var shown = false;
  var leaving = false;

  function show() {
    if (shown) return;
    shown = true;
    dialog.removeAttribute('open');
    dialog.showModal();
    // The box itself gets the focus, and not its first link or button. A screen reader reads the title, and Tab
    // moves on to the first control.
    dialog.focus();
    document.documentElement.style.overflow = 'hidden';
  }

  function leave() {
    leaving = true;
    dialog.close();
  }

  dialog.querySelectorAll('[data-modal-close]').forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', leave);
  });

  // Escape. A box that must be answered ignores it.
  dialog.addEventListener('cancel', function (event) {
    if (!dismissible) event.preventDefault();
  });

  // Some browsers close a box on a second Escape even when the first was ignored, so one that must be answered
  // opens again.
  dialog.addEventListener('close', function () {
    shown = false;
    document.documentElement.style.overflow = '';

    if (!dismissible && !leaving) show();
    leaving = false;
  });

  // The backdrop is the dialog itself, because the padding sits on the inner box.
  if (dismissible) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) leave();
    });
  }

  document.querySelectorAll('[data-modal-open]').forEach(function (opener) {
    if (opener.getAttribute('data-modal-open') !== dialog.id) return;
    opener.addEventListener('click', show);
  });

  if (dialog.hasAttribute('open')) show();
});
`

// The same cross as the close button of Notice. The negative margins pull it into the padding of the box.
const closeButton =
  'inline-flex size-11 pointer-fine:size-9 shrink-0 -mt-2 -mr-2 cursor-pointer items-center justify-center rounded-control text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text [&[hidden]]:hidden'

// A box that opens above the page, for something the visitor has to read or answer before going on.
// The padding is on the inner box, so a click on the dialog itself can only be a click on the backdrop.
// Without the script it is only a fixed box, centred on the screen, and a closed one stays hidden.
export function Modal(props: ModalProps) {
  const { id, title, open, dismissible = true, closeLabel = 'Close', children } = props

  const classes = [
    'fixed inset-0 z-50 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto',
    'rounded-card border border-line bg-card p-0 font-sans text-ink shadow-float outline-none backdrop:bg-black/60',
    props.class ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const titleId = `${id}-title`

  return (
    <dialog
      id={id}
      data-modal
      data-dismissible={dismissible ? 'true' : 'false'}
      open={open}
      aria-labelledby={titleId}
      tabindex={-1}
      class={classes}
    >
      <div class="flex flex-col gap-4 p-6">
        <div class="flex items-start gap-3">
          <h2 id={titleId} class="type-heading min-w-0 flex-1">
            {title}
          </h2>

          {dismissible ? (
            <button type="button" data-modal-close hidden aria-label={closeLabel} class={closeButton}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          ) : null}
        </div>

        <div class="flex flex-col gap-3 text-sm text-ink-soft">{children}</div>
      </div>
    </dialog>
  )
}
