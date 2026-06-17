/**
 * Chat Input Component
 * Message input with send button
 */
'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({ onSend, disabled, placeholder = 'Message Lily...' }: ChatInputProps) {
  const [input, setInput] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-2 p-4 border-t border-gray-200 dark:border-gray-800">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
          }
        }}
        placeholder={placeholder}
        disabled={disabled}
        className={cn(
          'flex-1 resize-none rounded-xl px-4 py-3 bg-gray-100 dark:bg-gray-800',
          'text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400',
          'focus:outline-none focus:ring-2 focus:ring-purple-500',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'min-h-[52px] max-h-[200px]'
        )}
        rows={1}
      />
      
      <button
        type="submit"
        disabled={disabled || !input.trim()}
        className={cn(
          'flex-shrink-0 w-12 h-12 rounded-xl',
          'bg-gradient-to-br from-purple-500 to-pink-500',
          'text-white flex items-center justify-center',
          'hover:shadow-lg transition-all',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none'
        )}
      >
        <Send className="w-5 h-5" />
      </button>
    </form>
  );
}
