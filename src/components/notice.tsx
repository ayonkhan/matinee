import type { PropsWithChildren } from 'hono/jsx'

export type NoticeTone = 'neutral' | 'accent' | 'danger'

export type NoticeProps = PropsWithChildren<{
  title?: string
  tone?: NoticeTone
  // Add a close button. It needs noticeScript on the page. The button stays out of sight until the script runs,
  // so without JavaScript the notice simply stays.
  dismissible?: boolean
  // Close the notice by itself after this many seconds. It needs dismissible, and a danger notice never closes by itself,
  // because an error should not vanish before it is read. The timer waits while the pointer is over the notice or
  // something inside it has focus.
  autoClose?: number
  // The name a screen reader gives the close button.
  closeLabel?: string
  class?: string
}>

const tones: Record<NoticeTone, { box: string; title: string }> = {
  neutral: { box: 'border-line bg-sunken', title: 'text-ink' },
  accent: { box: 'border-accent-text/40 bg-accent/15', title: 'text-accent-text' },
  danger: { box: 'border-danger-line bg-danger/10', title: 'text-danger-text' },
}

// Shows the close button of each dismissible notice, closes the notice when it is pressed, and closes it after a
// while when it has an autoClose time. It closes with a short fade, or at once for a visitor who asked their device
// for less motion. The close is plain: it only hides the notice, and nothing is stored or sent.
// Add it to the page once, in a script tag, however many notices there are.
export const noticeScript = `
document.querySelectorAll('[data-notice]').forEach(function (notice) {
  var button = notice.querySelector('[data-notice-close]');
  if (!button) return;

  button.hidden = false;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var closed = false;
  var timer = null;
  var hovered = false;
  var since = 0;
  var left = Number(notice.getAttribute('data-auto-close')) * 1000;

  function stop() {
    if (timer === null) return;
    clearTimeout(timer);
    timer = null;
  }

  function close() {
    if (closed) return;
    closed = true;
    stop();

    if (reduce) {
      notice.hidden = true;
      return;
    }

    // Shrink to nothing, so the page below does not jump when the notice goes.
    notice.style.overflow = 'hidden';
    notice.style.height = notice.offsetHeight + 'px';
    notice.getBoundingClientRect();
    notice.style.transition = 'height .2s ease, opacity .2s ease, padding .2s ease, margin .2s ease, border-width .2s ease';
    notice.style.height = '0';
    notice.style.opacity = '0';
    notice.style.paddingTop = '0';
    notice.style.paddingBottom = '0';
    notice.style.marginTop = '0';
    notice.style.marginBottom = '0';
    notice.style.borderTopWidth = '0';
    notice.style.borderBottomWidth = '0';
    setTimeout(function () { notice.hidden = true; }, 250);
  }

  button.addEventListener('click', close);

  if (!(left > 0)) return;

  function inside() {
    return notice.contains(document.activeElement);
  }

  function pause() {
    if (timer === null) return;
    stop();
    left = left - (Date.now() - since);
  }

  function resume() {
    if (timer !== null || closed) return;
    since = Date.now();
    timer = setTimeout(close, Math.max(left, 0));
  }

  notice.addEventListener('mouseenter', function () { hovered = true; pause(); });
  notice.addEventListener('mouseleave', function () { hovered = false; if (!inside()) resume(); });
  notice.addEventListener('focusin', pause);
  notice.addEventListener('focusout', function () {
    setTimeout(function () { if (!hovered && !inside()) resume(); }, 0);
  });

  resume();
});
`

// The negative margins pull the button into the padding of the notice, so it does not make a one-line notice taller.
// The top one puts the middle of the button on the middle of the first line of text (20px tall): 44px high on a touch
// screen starts 12px up, 36px high with a mouse starts 8px up.
const closeButton =
  'inline-flex size-11 pointer-fine:size-9 shrink-0 -mt-3 -mb-3 pointer-fine:-mt-2 pointer-fine:-mb-2 -mr-3 cursor-pointer items-center justify-center rounded-control text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text [&[hidden]]:hidden'

export function Notice(props: NoticeProps) {
  const { title, tone = 'neutral', dismissible, autoClose, closeLabel = 'Close message', children } = props
  const style = tones[tone]

  const classes = [
    'flex flex-col gap-1 rounded-tile border px-4 py-3 font-sans text-sm text-ink',
    style.box,
    props.class ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  // Errors interrupt a screen reader, everything else waits for a pause.
  const role = tone === 'danger' ? 'alert' : 'status'

  const content = (
    <>
      {title ? <p class={`font-semibold ${style.title}`}>{title}</p> : null}
      <div>{children}</div>
    </>
  )

  if (!dismissible) {
    return (
      <div role={role} class={classes}>
        {content}
      </div>
    )
  }

  // An error never closes by itself, and a time of zero or less means never.
  const seconds = tone !== 'danger' && autoClose !== undefined && autoClose > 0 ? autoClose : undefined

  return (
    <div role={role} data-notice data-auto-close={seconds} class={classes}>
      <div class="flex items-start gap-3">
        <div class="flex min-w-0 flex-1 flex-col gap-1">{content}</div>

        <button type="button" data-notice-close hidden aria-label={closeLabel} class={closeButton}>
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
      </div>
    </div>
  )
}
