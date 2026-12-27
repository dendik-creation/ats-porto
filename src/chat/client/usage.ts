import { isChatUsage, type ChatUsage } from '../protocol';
import type { ChatStrings } from '../../i18n/ui/en/chat';

export function mountUsage(panel: HTMLDialogElement, signal: AbortSignal, copy: () => ChatStrings) {
  const meter = panel.querySelector<HTMLElement>('[data-chat-usage]')!;
  const button = meter.querySelector('button')!;
  const tip = meter.querySelector<HTMLElement>('.chat-usage-tip')!;
  const fill = meter.querySelector('.chat-usage-fill')!;
  let usage: ChatUsage | undefined;
  let request: AbortController | undefined;

  function render() {
    const strings = copy();
    const text = usage ? `${usage.used}/${usage.limit} request` : request ? strings.usageLoading : strings.usageUnavailable;
    tip.textContent = text;
    button.setAttribute('aria-label', `${strings.usage}: ${text}`);
    meter.toggleAttribute('data-usage-known', Boolean(usage));
    const percent = usage ? Math.min(100, 100 * usage.used / usage.limit) : 0;
    fill.setAttribute('stroke-dashoffset', String(100 - percent));
  }

  function cancelRefresh() {
    request?.abort();
    request = undefined;
  }

  async function refresh() {
    cancelRefresh();
    const controller = new AbortController();
    request = controller;
    render();
    try {
      const response = await fetch('/api/chat/usage', {
        credentials: 'same-origin',
        signal: AbortSignal.any([signal, controller.signal]),
      });
      const value: unknown = response.ok ? await response.json() : undefined;
      if (request === controller) usage = isChatUsage(value) ? value : undefined;
    } catch {
      if (request === controller) usage = undefined;
    } finally {
      if (request === controller) {
        request = undefined;
        render();
      }
    }
  }

  function complete(value: unknown) {
    cancelRefresh();
    if (isChatUsage(value)) usage = value;
    render();
  }

  function begin() {
    cancelRefresh();
    render();
  }

  const dismiss = () => {
    meter.removeAttribute('data-open');
    meter.setAttribute('data-dismissed', '');
  };
  button.addEventListener('click', () => {
    if (meter.hasAttribute('data-open')) dismiss();
    else {
      meter.removeAttribute('data-dismissed');
      meter.setAttribute('data-open', '');
    }
  }, { signal });
  button.addEventListener('blur', () => meter.removeAttribute('data-open'), { signal });
  document.addEventListener('pointerdown', (event) => {
    if (event.target instanceof Node && !meter.contains(event.target)) dismiss();
  }, { signal });
  meter.addEventListener('pointerenter', () => meter.removeAttribute('data-dismissed'), { signal });
  button.addEventListener('focus', () => meter.removeAttribute('data-dismissed'), { signal });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !panel.open || getComputedStyle(tip).display === 'none') return;
    event.preventDefault();
    dismiss();
  }, { capture: true, signal });
  panel.addEventListener('close', dismiss, { signal });

  return { render, refresh, begin, complete };
}
