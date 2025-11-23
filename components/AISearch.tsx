import React, { useState, useCallback, useRef, useEffect } from 'react';
import { searchWithAI } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface AISearchProps {
  isOpen: boolean;
  onClose: () => void;
}

const AISearch: React.FC<AISearchProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setAnswer(null);
    
    const result = await searchWithAI(query);
    
    setAnswer(result);
    setIsLoading(false);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-dark-card w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-primary-600 to-primary-700 text-white">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-robot"></i>
            <h2 className="font-bold text-lg">Phone Lee AI Assistant</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50 dark:bg-dark-bg custom-scrollbar">
          {!answer && !isLoading && (
            <div className="text-center text-gray-500 dark:text-gray-400 mt-10">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-600 dark:text-primary-400">
                <i className="fa-solid fa-bolt text-2xl"></i>
              </div>
              <p className="text-lg font-medium mb-2">Ask me anything about your studies!</p>
              <p className="text-sm">Try "Explain Newton's Second Law" or "How to solve integration by parts?"</p>
            </div>
          )}

          {isLoading && (
             <div className="flex flex-col items-center justify-center mt-10 space-y-4">
               <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
               <p className="text-sm text-gray-500 animate-pulse">Thinking...</p>
             </div>
          )}

          {answer && (
            <div className="prose dark:prose-invert max-w-none">
              <div className="bg-white dark:bg-dark-card p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                 <ReactMarkdown>{answer}</ReactMarkdown>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white dark:bg-dark-card border-t border-gray-100 dark:border-gray-800">
          <form onSubmit={handleSearch} className="relative">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type your doubt here..."
              className="w-full pl-5 pr-12 py-4 rounded-xl bg-gray-100 dark:bg-[#2a2a2a] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all shadow-inner"
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AISearch;
