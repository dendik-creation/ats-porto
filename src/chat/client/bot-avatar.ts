import { BotAvatar } from 'bot-avatars';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { reducedMotion } from '../../scripts/motion/tokens';

export function mountBotAvatar(host: HTMLElement) {
  const root = createRoot(host);
  const panel = document.querySelector<HTMLDialogElement>('#portfolio-chat');
  const inPanel = panel?.contains(host);
  const motion = matchMedia(reducedMotion);
  const render = () => {
    root.render(createElement(BotAvatar, {
      type: 'clover',
      size: Number(host.dataset.size),
      shading: 'plastic',
      interactive: false,
      jumpEvery: 0,
      state: panel?.hasAttribute('data-answering') ? 'working' : 'default',
      paused: motion.matches || (inPanel ? !panel?.open : Boolean(panel?.open)),
    }));
  };
  const state = new MutationObserver(render);
  if (panel) state.observe(panel, { attributes: true, attributeFilter: ['open', 'data-answering'] });
  motion.addEventListener('change', render);
  render();
  return () => {
    state.disconnect();
    motion.removeEventListener('change', render);
    root.unmount();
  };
}
