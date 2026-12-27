import { marked, type Token, type Tokens } from 'marked';

export function renderMarkdown(source: string, links: string[], site: string) {
  const allowed = new Set(links);
  const result = document.createDocumentFragment();
  const append = (parent: Node, tokens: Token[], depth = 0) => {
    if (depth > 24) return;
    for (const token of tokens) {
      const nested = (tag: string, children: Token[] = []) => {
        const node = document.createElement(tag);
        append(node, children, depth + 1);
        parent.appendChild(node);
        return node;
      };
      switch (token.type) {
        case 'paragraph':
        case 'heading': nested('p', token.tokens); break;
        case 'strong':
        case 'em':
        case 'blockquote': nested(token.type, token.tokens); break;
        case 'list': {
          const list = nested(token.ordered ? 'ol' : 'ul', token.items);
          if (list instanceof HTMLOListElement && Number.isSafeInteger(token.start)) list.start = token.start;
          break;
        }
        case 'list_item': nested('li', token.tokens); break;
        case 'codespan':
        case 'code': {
          const code = document.createElement('code');
          code.textContent = token.text;
          if (token.type === 'code') {
            const pre = document.createElement('pre');
            pre.append(code);
            parent.appendChild(pre);
          } else parent.appendChild(code);
          break;
        }
        case 'br': parent.appendChild(document.createElement('br')); break;
        case 'link': {
          const link = token as Tokens.Link;
          let url: URL | undefined;
          try { url = new URL(link.href, site || location.origin); } catch {}
          if (!url || !allowed.has(url.href) || !['https:', 'mailto:'].includes(url.protocol) || url.username || url.password) {
            append(parent, link.tokens, depth + 1);
            break;
          }
          const node = nested('a', link.tokens) as HTMLAnchorElement;
          node.href = url.origin === site ? `${url.pathname}${url.search}${url.hash}` : url.href;
          if (url.protocol === 'https:' && url.origin !== site) {
            node.target = '_blank';
            node.rel = 'noopener noreferrer';
          }
          break;
        }
        case 'text':
          if (token.tokens) append(parent, token.tokens, depth + 1);
          else parent.appendChild(document.createTextNode(token.text));
          break;
        case 'space':
        case 'html': break;
        // Never insert source images or unknown token types as HTML.
        case 'image': parent.appendChild(document.createTextNode(token.text)); break;
        default: parent.appendChild(document.createTextNode(token.raw)); break;
      }
    }
  };
  append(result, marked.lexer(source));
  return result;
}
