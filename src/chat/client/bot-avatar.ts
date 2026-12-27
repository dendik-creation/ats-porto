import { BotAvatar } from 'bot-avatars';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { reducedMotion } from '../../scripts/motion/tokens';

export function mountBotAvatar(host: HTMLElement) {
  const root = createRoot(host);
  const panel = document.querySelector<HTMLDialogElement>('#portfolio-chat');
  const inPanel = panel?.contains(host);
  const welcome = host.closest<HTMLElement>('[data-chat-empty]');
  const motion = matchMedia(reducedMotion);
  const render = () => {
    const working = inPanel ? host.hasAttribute('data-working') : panel?.hasAttribute('data-answering');
    root.render(createElement(BotAvatar, {
      type: 'ghost',
      size: Number(host.dataset.size),
      interactive: false,
      jumpEvery: 0,
      state: working ? 'working' : 'default',
      paused: motion.matches || (inPanel ? !panel?.open || welcome?.hidden === true : Boolean(panel?.open)),
    }));
  };
  const state = new MutationObserver(render);
  if (panel) state.observe(panel, { attributes: true, attributeFilter: inPanel ? ['open'] : ['open', 'data-answering'] });
  if (inPanel) state.observe(host, { attributes: true, attributeFilter: ['data-working'] });
  if (welcome) state.observe(welcome, { attributes: true, attributeFilter: ['hidden'] });
  motion.addEventListener('change', render);
  render();
  return () => {
    state.disconnect();
    motion.removeEventListener('change', render);
    root.unmount();
  };
}
