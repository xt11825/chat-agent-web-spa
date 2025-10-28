import ReactDOM from 'react-dom/client';

import ChatAgent from './components/ChatAgent';

import './styles/bundle.css';

declare global {
  interface Window {
    ChatAgentWidget?: {
      init: (options: {
        selector: string;
        open: boolean;
        onClose: () => void;
      }) => void;
    };
  }
}

export function init({
  selector = '#chat-container',
  open = false,
  onClose,
}: {
  selector?: string;
  open?: boolean;
  onClose?: () => void;
}) {
  const container = document.querySelector(selector);
  if (!container) return;

  let rootEl = container.querySelector('#chat-root');
  if (!rootEl) {
    rootEl = document.createElement('div');
    rootEl.id = 'chat-root';
    container.appendChild(rootEl);
  }

  const root = ReactDOM.createRoot(rootEl);
  root.render(<ChatAgent open={open} onClose={onClose} />);
}

window.ChatAgentWidget = { init };
