import { EventSourceParserStream } from 'eventsource-parser/stream';
import { gsap } from 'gsap';
import en from '../../i18n/ui/en/chat';
import id from '../../i18n/ui/id/chat';
import { chatLimits, isRecord, type ChatError, type ChatInput } from '../protocol';
import { duration, reducedMotion } from '../../scripts/motion/tokens';
import { renderMarkdown } from './markdown';
import { mountPanel } from './panel';
import { chatHistory, restoreSession, saveSession, savedMessageLimit, type Message } from './session';
import { chatActivity, formatChatSeconds } from '../activity';
import { mountUsage } from './usage';
import { spinnerVerbs } from './spinner-verbs';

const instances = new WeakMap<HTMLDialogElement, (trigger: HTMLAnchorElement) => void>();

function mount(panel: HTMLDialogElement) {
  const lifecycle = new AbortController();
  const { signal } = lifecycle;
  const get = <T extends HTMLElement>(selector: string) => panel.querySelector<T>(selector)!;
  const form = get<HTMLFormElement>('[data-chat-form]');
  const textarea = get<HTMLTextAreaElement>('textarea');
  const send = get<HTMLButtonElement>('[data-chat-send]');
  const reset = get<HTMLButtonElement>('[data-chat-reset]');
  const scroll = get('[data-chat-scroll]');
  const bottom = get('[data-chat-bottom]');
  const empty = get('[data-chat-empty]');
  const prompts = get('[data-chat-prompts]');
  const log = get('[data-chat-messages]');
  const announcement = get('[data-chat-announcement]');
  const avatarTemplate = get<HTMLTemplateElement>('[data-chat-reply-avatar]');
  const replyAvatar = avatarTemplate.content.firstElementChild?.cloneNode(true) as HTMLElement | undefined;
  const messages = restoreSession();
  const site = panel.dataset.site ?? '';
  const fineKeyboard = matchMedia('(min-width: 640px) and (pointer: fine)');
  const reduced = matchMedia(reducedMotion);
  const locale = () => document.documentElement.lang === 'id' ? 'id' : 'en';
  const copy = () => locale() === 'id' ? id : en;
  const usage = mountUsage(panel, signal, copy);
  const rows = new Map<Message, {
    row: HTMLElement;
    body: HTMLElement;
    status: HTMLElement;
    statusText: HTMLElement;
    label: HTMLElement;
    activity?: ReturnType<typeof chatActivity>;
  }>();
  const failures = new Map<Message, { code: ChatError; seconds: number }>();
  let active: AbortController | undefined;
  let progress = '';
  let retryAt = 0;
  let cooldownTimer = 0;
  let frame = 0;
  let saveTimer = 0;
  let composing = false;
  let pinned = true;
  let position = 0;

  const announce = (text: string) => { announcement.textContent = text; };
  const label = (element: HTMLElement, text: string) => {
    element.setAttribute('aria-label', text);
    if (element instanceof HTMLButtonElement) element.title = text;
  };
  const follow = () => { if (panel.open && pinned) scroll.scrollTop = scroll.scrollHeight; };
  const checkScroll = () => {
    if (!panel.open) return;
    position = scroll.scrollTop;
    pinned = scroll.scrollHeight - scroll.clientHeight - position < 56;
    bottom.hidden = pinned;
  };
  const resizeInput = () => {
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 144)}px`;
    follow();
  };
  const syncComposer = () => {
    label(send, active ? copy().stop : copy().send);
    send.toggleAttribute('data-stop', Boolean(active));
    panel.toggleAttribute('data-answering', Boolean(active));
    send.disabled = !active && (!textarea.value.trim() || Date.now() < retryAt);
    reset.disabled = messages.length === 0;
    empty.hidden = messages.length > 0;
    log.hidden = messages.length === 0;
    for (const button of log.querySelectorAll<HTMLButtonElement>('[data-chat-retry]')) {
      button.disabled = Boolean(active) || Date.now() < retryAt;
    }
  };
  const errorText = (code: ChatError, seconds = 0) => {
    const strings = copy();
    switch (code) {
      case 'RATE_LIMITED': return strings.limited(seconds || 60);
      case 'BUSY': return strings.busy;
      case 'UNAVAILABLE': return seconds ? strings.limited(seconds) : strings.unavailable;
      case 'TIMEOUT': return strings.timeout;
      case 'INVALID_REQUEST':
      case 'TOO_LARGE': return strings.invalid;
      default: return strings.error;
    }
  };
  const save = () => { window.clearTimeout(saveTimer); saveTimer = 0; saveSession(messages); };
  const scheduleSave = () => {
    if (!saveTimer) saveTimer = window.setTimeout(() => { saveTimer = 0; saveSession(messages); }, 200);
  };

  function updateStatus(message: Message) {
    const parts = rows.get(message);
    if (!parts) return;
    const latest = message === messages.at(-1);
    const strings = copy();
    parts.label.textContent = `${message.role === 'user' ? strings.user : strings.assistant}: `;
    const failure = failures.get(message);
    const answerLocale = parts.activity?.locale ?? locale();
    const answerCopy = answerLocale === 'id' ? id : en;
    const activity = answerCopy.activity[parts.activity?.kind ?? 'answer'];
    const timing = message.elapsedMs === undefined ? '' : activity.replace('{time}', formatChatSeconds(message.elapsedMs, answerLocale));
    const streaming = message.status === 'streaming' && Boolean(active);
    const text = streaming ? progress
      : message.status === 'error' ? errorText(failure?.code ?? 'STREAM_INTERRUPTED', failure?.seconds)
      : message.status === 'interrupted' ? strings.interrupted
      : message.status === 'length' ? [timing, answerCopy.truncated].filter(Boolean).join(' · ')
      : timing;
    parts.status.lang = streaming ? 'en' : message.status === 'error' || message.status === 'interrupted' ? locale() : answerLocale;
    parts.status.hidden = !text;
    parts.statusText.textContent = text;
    if (latest && message.role === 'assistant' && replyAvatar) {
      if (streaming || timing) {
        replyAvatar.toggleAttribute('data-working', streaming);
        if (replyAvatar.parentElement !== parts.status) parts.status.prepend(replyAvatar);
      } else replyAvatar.remove();
    }
    const existing = parts.row.querySelector<HTMLButtonElement>('[data-chat-retry]');
    if (message.status === 'error' && latest) {
      const retry = existing ?? document.createElement('button');
      retry.type = 'button';
      retry.className = 'chat-retry';
      retry.dataset.chatRetry = '';
      retry.textContent = strings.retry;
      if (!existing) parts.row.append(retry);
    } else existing?.remove();
  }

  function paint(message: Message) {
    const parts = rows.get(message);
    if (!parts) return;
    try {
      if (message.role === 'assistant') parts.body.replaceChildren(renderMarkdown(message.content, message.links, site));
      else parts.body.textContent = message.content;
    } catch {
      parts.body.textContent = message.content;
    }
    updateStatus(message);
    follow();
  }

  function addRow(message: Message, question?: string) {
    const row = document.createElement('li');
    const labelNode = document.createElement('span');
    const body = document.createElement('div');
    const status = document.createElement('p');
    const statusText = document.createElement('span');
    row.className = 'chat-message';
    row.dataset.role = message.role;
    labelNode.className = 'sr-only';
    body.className = 'chat-answer';
    status.className = 'chat-message-status';
    status.hidden = true;
    status.append(statusText);
    row.append(labelNode, body, status);
    log.append(row);
    rows.set(message, { row, body, status, statusText, label: labelNode, activity: question ? chatActivity(question) : undefined });
    paint(message);
  }

  function suggestedQuestions() {
    const strings = copy();
    const path = location.pathname.replace(/^\/id(?=\/|$)/, '').split('/').filter(Boolean);
    if (path[0] === 'projects' && path[1]) {
      const title = document.querySelector('main h1')?.textContent?.trim().replace(/\.$/, '') ?? '';
      if (title) return strings.project(title);
    }
    if (path[0] === 'projects') return strings.projects;
    if (path[0] === 'credentials') return path[1] ? strings.credential : strings.credentials;
    if (path[0] === 'experience') return strings.experience;
    if (path[0] === 'volunteer') return strings.volunteer;
    return strings.general;
  }

  function updatePage() {
    const strings = copy();
    for (const element of panel.querySelectorAll<HTMLElement>('[data-chat-text], [data-chat-label]')) {
      const key = (element.dataset.chatText ?? element.dataset.chatLabel) as keyof typeof strings;
      const text = strings[key];
      if (typeof text !== 'string') continue;
      if (element.dataset.chatText) element.textContent = text;
      else label(element, text);
    }
    textarea.placeholder = strings.placeholder;
    usage.render();
    if (!messages.length) {
      prompts.replaceChildren(...suggestedQuestions().map((question) => {
        const li = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'chat-prompt';
        button.dataset.chatQuestion = question;
        button.textContent = question;
        li.append(button);
        return li;
      }));
    }
    for (const message of messages) updateStatus(message);
    syncComposer();
  }

  const toggle = mountPanel(panel, signal, updatePage);

  function stop() {
    if (active) active.abort();
  }

  async function generate(question: string, reply: Message) {
    const started = performance.now();
    const controller = new AbortController();
    active = controller;
    progress = `${spinnerVerbs[Math.floor(Math.random() * spinnerVerbs.length)]}…`;
    usage.begin();
    reply.status = 'streaming';
    reply.links = [];
    reply.content = '';
    delete reply.elapsedMs;
    failures.delete(reply);
    paint(reply);
    syncComposer();
    save();
    announce(copy().loading);
    const input: ChatInput = {
      message: question,
      history: chatHistory(messages.slice(0, -2)),
      context: { pathname: location.pathname, locale: locale() },
    };
    let failure: ChatError = 'STREAM_INTERRUPTED';
    let seconds = 0;
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
        body: JSON.stringify(input),
        signal: controller.signal,
        credentials: 'same-origin',
      });
      if (!response.ok) {
        failure = (await response.json()).code ?? failure;
        seconds = Math.min(86400, Math.max(0, Number(response.headers.get('Retry-After')) || 0));
        if (seconds && [429, 503].includes(response.status)) {
          retryAt = Date.now() + seconds * 1000;
          clearTimeout(cooldownTimer);
          cooldownTimer = window.setTimeout(syncComposer, seconds * 1000);
        }
        throw Error();
      }
      if (!response.body || !response.headers.get('Content-Type')?.startsWith('text/event-stream')) throw Error();
      const stream = response.body.pipeThrough(new TextDecoderStream())
        .pipeThrough(new EventSourceParserStream({ maxBufferSize: 32000 }));
      const reader = stream.getReader();
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) throw Error();
          if (active !== controller) return;
          const payload: unknown = JSON.parse(value.data);
          if (!isRecord(payload)) throw Error();
          if (value.event === 'delta' && typeof payload.content === 'string') {
            reply.content = (reply.content + payload.content).slice(0, chatLimits.answer);
            if (!frame) frame = requestAnimationFrame(() => { frame = 0; paint(reply); });
            scheduleSave();
          } else if (value.event === 'done') {
            if (!reply.content.trim()) { failure = 'EMPTY_RESPONSE'; throw Error(); }
            const links = Array.isArray(payload.links) ? payload.links : [];
            reply.links = links.filter((link): link is string => typeof link === 'string' && link.length < 2048).slice(0, 160);
            reply.status = payload.finishReason === 'length' ? 'length' : 'complete';
            reply.elapsedMs = Math.round(performance.now() - started);
            usage.complete(payload.usage);
            announce(reply.status === 'length' ? copy().truncated : copy().completed);
            break;
          } else if (value.event === 'error') {
            failure = payload.code === 'TIMEOUT' ? 'TIMEOUT' : 'STREAM_INTERRUPTED';
            throw Error();
          }
        }
      } finally {
        void reader.cancel().catch(() => {});
        reader.releaseLock();
      }
    } catch {
      if (active !== controller) return;
      reply.status = controller.signal.aborted ? 'interrupted' : 'error';
      if (reply.status === 'error') failures.set(reply, { code: failure, seconds });
      announce(reply.status === 'interrupted' ? copy().interrupted : errorText(failure, seconds));
    } finally {
      if (active === controller) {
        active = undefined;
        cancelAnimationFrame(frame);
        frame = 0;
        paint(reply);
        save();
        syncComposer();
      }
    }
  }

  function submit(value: string, focus: boolean) {
    const question = value.trim();
    if (!question || question.length > chatLimits.input || active || Date.now() < retryAt) return;
    const first = messages.length === 0;
    const last = messages.at(-1);
    const user: Message = { role: 'user', content: question, status: 'complete', links: [] };
    const reply: Message = { role: 'assistant', content: '', status: 'streaming', links: [] };
    messages.push(user, reply);
    if (last) updateStatus(last);
    while (messages.length > savedMessageLimit) {
      const old = messages.shift()!;
      rows.get(old)?.row.remove();
      rows.delete(old);
      failures.delete(old);
    }
    const focusedPrompt = empty.contains(document.activeElement);
    pinned = true;
    addRow(user);
    addRow(reply, question);
    textarea.value = '';
    syncComposer();
    resizeInput();
    if (focus && fineKeyboard.matches) textarea.focus({ preventScroll: true });
    else if (first && focusedPrompt) scroll.focus({ preventScroll: true });
    if (first && !reduced.matches) gsap.fromTo(rows.get(user)!.row, { y: 5, opacity: 0 }, {
      y: 0, opacity: 1, duration: duration.fast, clearProps: 'opacity,transform',
    });
    void generate(question, reply);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (active) stop();
    else submit(textarea.value, true);
  }, { signal });
  textarea.addEventListener('input', () => { resizeInput(); syncComposer(); }, { signal });
  textarea.addEventListener('compositionstart', () => { composing = true; }, { signal });
  textarea.addEventListener('compositionend', () => { composing = false; }, { signal });
  textarea.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing || composing || !fineKeyboard.matches) return;
    event.preventDefault();
    if (!active) form.requestSubmit();
  }, { signal });
  prompts.addEventListener('click', (event) => {
    const button = event.target instanceof Element && event.target.closest<HTMLElement>('[data-chat-question]');
    if (button && button.dataset.chatQuestion) submit(button.dataset.chatQuestion, true);
  }, { signal });
  log.addEventListener('click', (event) => {
    const button = event.target instanceof Element && event.target.closest('[data-chat-retry]');
    const reply = messages.at(-1);
    const question = messages.at(-2)?.content;
    if (button && !active && Date.now() >= retryAt && reply?.status === 'error' && question) {
      void generate(question, reply);
      if (fineKeyboard.matches) textarea.focus({ preventScroll: true });
      else send.focus({ preventScroll: true });
    }
  }, { signal });
  reset.addEventListener('click', () => {
    stop();
    active = undefined;
    cancelAnimationFrame(frame);
    frame = 0;
    messages.length = 0;
    rows.clear();
    failures.clear();
    replyAvatar?.remove();
    log.replaceChildren();
    textarea.value = '';
    pinned = true;
    position = 0;
    bottom.hidden = true;
    resizeInput();
    updatePage();
    save();
    announce(copy().reset);
    get('[data-chat-close]').focus({ preventScroll: true });
  }, { signal });
  scroll.addEventListener('scroll', checkScroll, { passive: true, signal });
  bottom.addEventListener('click', () => {
    pinned = true;
    follow();
    checkScroll();
    scroll.focus({ preventScroll: true });
  }, { signal });
  window.addEventListener('pagehide', () => { stop(); save(); }, { signal });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && panel.open && !active) void usage.refresh();
  }, { signal });
  const observer = new MutationObserver(() => {
    if (panel.isConnected) return;
    observer.disconnect();
    lifecycle.abort();
    stop();
    cancelAnimationFrame(frame);
    clearTimeout(cooldownTimer);
    save();
  });
  observer.observe(document.body, { childList: true });
  messages.forEach((message, index) => addRow(message, message.role === 'assistant' ? messages[index - 1].content : undefined));
  updatePage();

  return (trigger: HTMLAnchorElement) => {
    const wasOpen = panel.open;
    toggle(trigger);
    if (!wasOpen && !active) void usage.refresh();
    if (!wasOpen) requestAnimationFrame(() => {
      const saved = position;
      resizeInput();
      scroll.scrollTop = pinned ? scroll.scrollHeight : saved;
      checkScroll();
    });
  };
}

export function openChat(panel: HTMLDialogElement, trigger: HTMLAnchorElement) {
  let toggle = instances.get(panel);
  if (!toggle) {
    toggle = mount(panel);
    instances.set(panel, toggle);
  }
  toggle(trigger);
}
