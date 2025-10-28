import { useEffect, useRef, useState } from 'react';

import {
  RideBadge,
  RideBottomSheet,
  RideButton,
} from '@rimac-seguros/ride-system-components';

import { useWebSocket } from '../../hooks/useWebSocket';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

type WebSocketMessage = {
  type?: 'chunk' | 'end' | 'error';
  delta?: string;
  text?: string;
  content?: string;
  done?: boolean;
  message?: string;
};

type Props = {
  open?: boolean;
  onClose?: () => void;
};

const ChatAgent = ({ open = false }: Props) => {
  const [currentOpen, setCurrentOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [shouldConnect, setShouldConnect] = useState(false);
  const [currentAssistantMessage, setCurrentAssistantMessage] = useState('');
  const [isReceivingChunks, setIsReceivingChunks] = useState(false);

  const { isConnected, lastMessage, sendMessage } = useWebSocket(
    shouldConnect
      ? 'wss://p0w1tzro9b.execute-api.us-east-1.amazonaws.com/DESA/'
      : '',
    {
      onOpen: () => {
        console.log('Connected to WebSocket');
      },
      onClose: () => {
        console.log('Disconnected from WebSocket');
        setShouldConnect(false);
        setIsReceivingChunks(false);
        setCurrentAssistantMessage('');
      },
    },
  );

  // Procesar lastMessage cuando cambia
  useEffect(() => {
    if (!lastMessage) return;

    const data: WebSocketMessage = lastMessage as WebSocketMessage;
    console.log('Received chunk:', data);

    // Manejar diferentes tipos de mensajes del WebSocket
    if (data.type === 'chunk' || data.delta || data.text) {
      // Es un chunk de texto
      setIsReceivingChunks(true);
      const chunkText = data.text || data.delta || data.content || '';
      setCurrentAssistantMessage((prev) => prev + chunkText);
    } else if (data.type === 'end' || data.done) {
      // Fin del stream
      setIsReceivingChunks(false);
      setCurrentAssistantMessage((prev) => {
        if (prev) {
          setMessages((msgs) => [
            ...msgs,
            {
              role: 'assistant',
              content: prev,
              timestamp: new Date().toISOString(),
            },
          ]);
        }
        return '';
      });
    } else if (data.type === 'error') {
      // Manejo de errores
      console.error('WebSocket error:', data.message);
      setIsReceivingChunks(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Error: ${data.message || 'Unknown error'}`,
          timestamp: new Date().toISOString(),
        },
      ]);
      setCurrentAssistantMessage('');
    } else {
      // Mensaje completo (no chunk)
      const content =
        data.message || data.content || data.text || JSON.stringify(data);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content,
          timestamp: new Date().toISOString(),
        },
      ]);
    }
  }, [lastMessage]);

  // Auto-scroll al último mensaje
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, currentAssistantMessage]);

  const handleConnect = () => {
    setShouldConnect(true);
  };

  const handleDisconnect = () => {
    setShouldConnect(false);
  };

  const handleSendMessage = () => {
    if (inputMessage.trim() && isConnected) {
      // Agregar mensaje del usuario inmediatamente
      const userMessage: Message = {
        role: 'user',
        content: inputMessage.trim(),
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMessage]);

      // Enviar al WebSocket
      sendMessage({
        action: 'invokeModel',
        user_email: 'miguel123',
        session_id: 'miguel123',
        prompt: {
          role: 'user',
          parts: [
            {
              text: inputMessage.trim(),
            },
          ],
        },
      });

      setInputMessage('');
      setCurrentAssistantMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex items-center gap-5">
      <span className="flex ride-sys-text-paragraph-2xlarge-default">
        {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
      </span>
      <span className="flex ride-sys-text-paragraph-2xlarge-default">
        Messages: {messages.length}
      </span>
      <RideButton
        text={isConnected ? 'Disconnect' : 'Connect'}
        onClick={isConnected ? handleDisconnect : handleConnect}
      />
      <RideButton
        text={open ? 'Close' : 'Open'}
        onClick={() => setCurrentOpen(true)}
      />
      <RideBadge primaryText="Custom Badge" />
      <div ref={containerRef} className="fixed top-0 right-0 h-32 w-32"></div>

      {currentOpen && (
        <RideBottomSheet
          isOpen={currentOpen}
          container={containerRef.current}
          onOpenChange={(_) => {
            if (!_) setCurrentOpen(false);
          }}
          title="Chat Agent"
        >
          <div className="p-4">
            <h2 className="ride-sys-text-heading-4xlarge-default mb-4">
              Chat Agent
            </h2>
            <RideButton
              text={isConnected ? '🔴 Disconnect' : '🟢 Connect'}
              onClick={isConnected ? handleDisconnect : handleConnect}
              size="small"
            />
            <p className="ride-sys-text-paragraph-1xlarge-default mb-4">
              WebSocket Status:{' '}
              {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
            </p>
            {/* Messages container */}
            <div className="flex-1 overflow-y-auto mb-4 border rounded p-4 max-h-96 bg-gray-50">
              {messages.length === 0 && !currentAssistantMessage ? (
                <p className="text-gray-500 italic text-center">
                  No messages yet...
                </p>
              ) : (
                <>
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`mb-3 p-3 rounded-lg max-w-[80%] ${
                        msg.role === 'user'
                          ? 'ml-auto text-white bg-blue-500'
                          : 'mr-auto bg-white border border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm">
                          {msg.role === 'user' ? '👤 You' : '🤖 Assistant'}
                        </span>
                        <span className="text-xs opacity-70">
                          {new Date(msg.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="whitespace-pre-wrap wrap-break-words">
                        {msg.content}
                      </p>
                    </div>
                  ))}

                  {/* Mensaje en progreso (chunks) */}
                  {currentAssistantMessage && (
                    <div className="mb-3 p-3 rounded-lg max-w-[80%] mr-auto bg-white border border-gray-200">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm">🤖 Assistant</span>
                        {isReceivingChunks && (
                          <span className="text-xs text-gray-500">
                            typing...
                          </span>
                        )}
                      </div>
                      <p className="whitespace-pre-wrap wrap-break-words">
                        {currentAssistantMessage}
                        {isReceivingChunks && (
                          <span className="inline-block w-1 h-4 ml-1 bg-gray-400 animate-pulse"></span>
                        )}
                      </p>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>
            {/* Input area */}
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Escribe un mensaje..."
                className="flex-1 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={!isConnected || isReceivingChunks}
              />
              <RideButton
                text="Send"
                onClick={handleSendMessage}
                disabled={
                  !isConnected || !inputMessage.trim() || isReceivingChunks
                }
              />
            </div>
          </div>
        </RideBottomSheet>
      )}
    </div>
  );
};

export default ChatAgent;
