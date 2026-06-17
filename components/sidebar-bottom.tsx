/**
 * Bottom Sidebar View
 * Discord/Slack style bottom panel
 */
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Minimize2 } from 'lucide-react';
import { useChatStore } from '@/lib/store';
import { ChatContainer } from './chat-container';

export function SidebarBottom() {
  const { isOpen, toggleOpen } = useChatStore();
  
  return (
    <>
      {/* Toggle button when closed */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            onClick={toggleOpen}
            className="fixed right-4 bottom-4 w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-shadow z-50 flex items-center justify-center"
          >
            <span className="text-2xl">💜</span>
          </motion.button>
        )}
      </AnimatePresence>
      
      {/* Bottom panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 h-[400px] md:h-[500px] shadow-2xl z-50"
          >
            <div className="relative h-full">
              {/* Header controls */}
              <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                <button
                  onClick={toggleOpen}
                  className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <ChatContainer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
