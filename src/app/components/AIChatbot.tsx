import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! I can help you find events. Try asking me "Find events this weekend" or "Any music events nearby?"',
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'I found several events that match your criteria. Here are my top recommendations...',
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);

    setInputValue('');
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 rounded-full p-4 transition-all duration-200 z-50"
          style={{
            backgroundColor: '#2E1A1A',
            color: '#FFFFFF',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(46, 26, 26, 0.3)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(46, 26, 26, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(46, 26, 26, 0.3)';
          }}
        >
          <MessageCircle size={28} />
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div
          className="fixed bottom-8 right-8 rounded-2xl overflow-hidden z-50"
          style={{
            width: '400px',
            height: '600px',
            backgroundColor: '#FFFFFF',
            boxShadow: '0 12px 48px rgba(46, 26, 26, 0.15)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Header */}
          <div
            className="px-6 py-4 flex items-center justify-between"
            style={{
              backgroundColor: '#2E1A1A',
              color: '#FFFFFF',
            }}
          >
            <div className="flex items-center gap-3">
              <MessageCircle size={24} />
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>
                  Event Assistant
                </h3>
                <p style={{ fontSize: '12px', opacity: 0.9, margin: 0 }}>
                  Always here to help
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg transition-all"
              style={{
                backgroundColor: 'transparent',
                color: '#FFFFFF',
                border: 'none',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto p-6"
            style={{
              backgroundColor: '#F5F3EE',
            }}
          >
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className="rounded-2xl px-4 py-3 max-w-[80%]"
                    style={{
                      backgroundColor:
                        message.sender === 'user' ? '#2E1A1A' : '#FFFFFF',
                      color: message.sender === 'user' ? '#FFFFFF' : '#2E1A1A',
                      fontSize: '14px',
                      lineHeight: 1.5,
                      boxShadow:
                        message.sender === 'ai'
                          ? '0 2px 8px rgba(46, 26, 26, 0.04)'
                          : 'none',
                    }}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Input */}
          <div
            className="p-4 border-t"
            style={{
              backgroundColor: '#FFFFFF',
              borderColor: '#D4CFC4',
            }}
          >
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                backgroundColor: '#F5F3EE',
                border: '1px solid #D4CFC4',
              }}
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleSend();
                }}
                placeholder="Ask me anything..."
                className="flex-1 outline-none"
                style={{
                  fontSize: '14px',
                  color: '#2E1A1A',
                  backgroundColor: 'transparent',
                  border: 'none',
                }}
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="p-2 rounded-full transition-all"
                style={{
                  backgroundColor: inputValue.trim() ? '#2E1A1A' : '#E5E2DA',
                  color: '#FFFFFF',
                  border: 'none',
                  cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
                }}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}