/**
 * Chat Message Component
 * Displays individual messages with personality indicators
 */
'use client';

import { motion } from 'framer-motion';
import { Sparkles, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/lib/store';

interface ChatMessageProps {
  message: ChatMessage;
}

export function ChatMessageComponent({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'flex gap-3 p-4',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
      )}
      
      <div className={cn(
        'flex flex-col gap-2 max-w-[80%]',
        isUser && 'items-end'
      )}>
        <div className={cn(
          'rounded-2xl px-4 py-3',
          isUser 
            ? 'bg-blue-600 text-white' 
            : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
        )}>
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
        
        {/* Lily's personality indicators */}
        {!isUser && message.personality && (
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <span className="capitalize">{message.personality.emotionalContext.userMood}</span>
            <span>•</span>
            <span>{message.personality.emotionalContext.complexity} complexity</span>
            {message.confidence && (
              <>
                <span>•</span>
                <span>{Math.round(message.confidence * 100)}% confident</span>
              </>
            )}
          </div>
        )}
        
        {/* Proactive suggestions */}
        {!isUser && message.suggestions && message.suggestions.length > 0 && (
          <div className="flex flex-col gap-1 mt-2">
            {message.suggestions.map((suggestion, i) => (
              <button
                key={i}
                className="text-xs text-left px-3 py-2 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
              >
                💡 {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
      
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
      )}
    </motion.div>
  );
}
