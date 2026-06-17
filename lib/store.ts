/**
 * Lily Chat Store
 * Global state management for chat UI
 */
import { create } from 'zustand';
import { lilyAPI, type LilyResponse } from '@/lib/lily-api';

export type ViewMode = 'fullscreen' | 'sidebar-left' | 'sidebar-right' | 'sidebar-bottom' | 'mobile' | 'widget';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  confidence?: number;
  personality?: LilyResponse['personality'];
  suggestions?: string[];
}

interface ChatStore {
  // State
  conversationId: string;
  messages: ChatMessage[];
  isLoading: boolean;
  viewMode: ViewMode;
  isOpen: boolean;
  theme: 'light' | 'dark';
  
  // Actions
  sendMessage: (content: string) => Promise<void>;
  setViewMode: (mode: ViewMode) => void;
  toggleOpen: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  clearConversation: () => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  // Initial state
  conversationId: crypto.randomUUID(),
  messages: [],
  isLoading: false,
  viewMode: 'fullscreen',
  isOpen: true,
  theme: 'dark',
  
  // Send message to Lily
  sendMessage: async (content: string) => {
    const { conversationId, messages } = get();
    
    // Add user message
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    
    set({ messages: [...messages, userMessage], isLoading: true });
    
    try {
      const response = await lilyAPI.sendMessage({
        conversationId,
        message: content,
        provider: 'openai',
        model: 'gpt-4o-mini',
        enableTools: true,
        enableMetaLearning: true,
        adaptPersonality: true,
      });
      
      // Add Lily's response
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response.content,
        timestamp: new Date(),
        confidence: response.confidence,
        personality: response.personality,
        suggestions: response.proactiveSuggestions,
      };
      
      set({ messages: [...get().messages, assistantMessage], isLoading: false });
    } catch (error) {
      console.error('Failed to send message:', error);
      set({ isLoading: false });
    }
  },
  
  setViewMode: (mode) => set({ viewMode: mode }),
  
  toggleOpen: () => set({ isOpen: !get().isOpen }),
  
  setTheme: (theme) => set({ theme }),
  
  clearConversation: () => set({
    conversationId: crypto.randomUUID(),
    messages: [],
  }),
}));
