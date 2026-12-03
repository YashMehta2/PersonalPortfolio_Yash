import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';

const SUGGESTIONS = [
  "What are your top projects?",
  "Frontend and backend skills?",
  "How can I connect with you?"
];

const ChatIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = () => {
      setIsOpen(false);
    };

    router.events.on('routeChangeStart', handleRouteChange);

    return () => {
      router.events.off('routeChangeStart', handleRouteChange);
    };
  }, [router.events]);
  const [messages, setMessages] = useState([
    { role: 'model', text: "Hi! I'm Yash's AI assistant. Ask me anything about his skills, experience, or projects!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e, directText = null) => {
    e?.preventDefault();
    const messageToSend = directText || input.trim();
    if (!messageToSend || isLoading) return;

    if (!directText) setInput('');
    setMessages(prev => [...prev, { role: 'user', text: messageToSend }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageToSend,
          history: messages.filter(m => m.role !== 'model' || m.text !== "Hi! I'm Yash's AI assistant. Ask me anything about his skills, experience, or projects!")
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response');
      }

      setMessages(prev => [...prev, { role: 'model', text: data.reply }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Oops, something went wrong. " + error.message }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-8 sm:right-8 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[90vw] max-w-[350px] sm:w-[350px] bg-light dark:bg-dark border-2 border-dark dark:border-light rounded-2xl shadow-xl flex flex-col overflow-hidden origin-bottom-right"
            style={{ height: '450px', maxHeight: '80vh' }}
          >
            {/* Header */}
            <div className="bg-dark dark:bg-light text-light dark:text-dark p-4 flex justify-between items-center">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <ChatIcon /> AI Assistant
              </h3>
              <button onClick={() => setIsOpen(false)} className="hover:opacity-75 transition-opacity">
                <CloseIcon />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 bg-light dark:bg-dark">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] p-3 rounded-xl text-sm ${
                    msg.role === 'user'
                      ? 'bg-primary dark:bg-primaryDark text-light self-end rounded-tr-none'
                      : 'bg-gray-200 dark:bg-gray-700 text-dark dark:text-light self-start rounded-tl-none'
                  }`}
                >
                  {msg.role === 'model' ? (
                    <ReactMarkdown
                      components={{
                        a: ({ node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" className="text-primary dark:text-primaryDark underline font-semibold" />,
                        strong: ({ node, ...props }) => <strong {...props} className="font-bold text-primary dark:text-primaryDark" />,
                        p: ({ node, ...props }) => <p {...props} className="m-0" />
                      }}
                    >
                      {msg.text}
                    </ReactMarkdown>
                  ) : (
                    msg.text
                  )}
                </div>
              ))}
              
              {/* Suggestion Chips */}
              {!isLoading && messages.length < 4 && (
                <div className="flex flex-col gap-2 self-start mt-2 items-start">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 ml-1">Suggested questions:</p>
                  {SUGGESTIONS.map((sug, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(null, sug)}
                      className="text-left text-xs bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-dark dark:text-light px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-sm"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="bg-gray-200 dark:bg-gray-700 text-dark dark:text-light self-start rounded-xl rounded-tl-none p-3 max-w-[85%] text-sm flex gap-1">
                  <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2 }}>.</motion.span>
                  <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }}>.</motion.span>
                  <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }}>.</motion.span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-3 border-t-2 border-dark dark:border-light flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask something..."
                className="flex-1 bg-transparent outline-none text-dark dark:text-light text-sm px-2"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-dark dark:bg-light text-light dark:text-dark px-3 py-2 rounded-lg font-semibold text-sm hover:opacity-80 disabled:opacity-50 transition-opacity"
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="absolute bottom-0 right-0 bg-primary dark:bg-primaryDark text-light p-4 rounded-full shadow-lg border-2 border-dark dark:border-light flex items-center justify-center origin-center"
            aria-label="Open Chat"
          >
            <ChatIcon />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
