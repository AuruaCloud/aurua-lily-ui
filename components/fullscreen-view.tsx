/**
 * Fullscreen View
 * Desktop/web app main interface
 */
'use client';

import { ChatContainer } from './chat-container';

export function FullscreenView() {
  return (
    <div className="h-screen w-screen">
      <ChatContainer />
    </div>
  );
}
