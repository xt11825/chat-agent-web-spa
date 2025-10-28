import React from 'react';

import ReactDOM from 'react-dom/client';

import ChatAgent from './components/ChatAgent';

import './styles/bundle.css';

export function init({
  selector = '#chat-container',
  className = '',
  open = false,
  onClose,
}: {
  selector?: string;
  className?: string;
  open?: boolean;
  onClose?: () => void;
}) {
  const container = document.querySelector(selector);
  if (!container) return;

  if (className?.trim()) {
    const classes = className.split(/\s+/).filter(Boolean);
    if (container instanceof HTMLElement) {
      container.classList.add(...classes);
    } else {
      const el = container as Element & { classList?: DOMTokenList };
      if (el.classList) {
        el.classList.add(...classes);
      }
    }
  }

  const shadowRoot =
    container.shadowRoot || container.attachShadow({ mode: 'open' });

  let rootEl = shadowRoot.querySelector('#chat-root');

  if (!rootEl) {
    const styleEl = document.createElement('link');
    styleEl.rel = 'stylesheet';
    styleEl.href = new URL('./chat-agent-widget.css', import.meta.url).href;
    shadowRoot.appendChild(styleEl);

    rootEl = document.createElement('div');
    rootEl.id = 'chat-root';
    shadowRoot.appendChild(rootEl);
  }

  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <ChatAgent open={open} onClose={onClose} />
    </React.StrictMode>,
  );
}
