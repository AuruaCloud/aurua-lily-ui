'use client';

import { useState } from 'react';
import { FullscreenView } from '@/components/fullscreen-view';
import { SidebarLeft } from '@/components/sidebar-left';
import { SidebarRight } from '@/components/sidebar-right';
import { SidebarBottom } from '@/components/sidebar-bottom';
import { useChatStore, type ViewMode } from '@/lib/store';
import { Monitor, PanelLeft, PanelRight, PanelBottom, Smartphone, Code } from 'lucide-react';
import { cn } from '@/lib/utils';
import { currentOrg, isFeatureEnabled } from '@/lib/org-config';

export default function Home() {
  const { viewMode, setViewMode } = useChatStore();
  
  const allViewModes: { mode: ViewMode; label: string; icon: any; description: string; featureKey: keyof typeof currentOrg.features }[] = [
    { mode: 'fullscreen', label: 'Fullscreen', icon: Monitor, description: 'Desktop web app', featureKey: 'enableFullscreen' },
    { mode: 'sidebar-left', label: 'Left Sidebar', icon: PanelLeft, description: 'Navigation style', featureKey: 'enableLeftSidebar' },
    { mode: 'sidebar-right', label: 'Right Sidebar', icon: PanelRight, description: 'VS Code style', featureKey: 'enableRightSidebar' },
    { mode: 'sidebar-bottom', label: 'Bottom Panel', icon: PanelBottom, description: 'Discord style', featureKey: 'enableBottomPanel' },
    { mode: 'mobile', label: 'Mobile', icon: Smartphone, description: 'Touch optimized', featureKey: 'enableMobile' },
    { mode: 'widget', label: 'Widget', icon: Code, description: 'Embeddable', featureKey: 'enableWidget' },
  ];

  // Filter by enabled features for this organization
  const viewModes = allViewModes.filter(mode => isFeatureEnabled(mode.featureKey));
  
  return (
    <div className="h-screen w-screen bg-gray-50 dark:bg-gray-950">
      {/* View Mode Selector */}
      <div className="absolute top-4 left-4 z-50 bg-white dark:bg-gray-900 rounded-xl shadow-lg p-2 flex flex-col gap-2">
        <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
          View Mode
        </div>
        {viewModes.map(({ mode, label, icon: Icon, description }) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            className={cn(
              'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left',
              viewMode === mode
                ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
            )}
          >
            <Icon className="w-4 h-4" />
            <div className="flex-1">
              <div className="text-sm font-medium">{label}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{description}</div>
            </div>
          </button>
        ))}
      </div>
      
      {/* Demo Content (for sidebar views) */}
      {(viewMode === 'sidebar-left' || viewMode === 'sidebar-right' || viewMode === 'sidebar-bottom') && (
        <div className="h-full w-full flex items-center justify-center p-8">
          <div className="text-center max-w-2xl">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Lily AI Multi-View Demo
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Click the 💜 button to open Lily in {viewMode === 'sidebar-left' ? 'left sidebar' : viewMode === 'sidebar-right' ? 'right sidebar' : 'bottom panel'} mode!
            </p>
            <div className="grid grid-cols-2 gap-4 text-left">
              <div className="p-4 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <h3 className="font-semibold mb-2">✨ Real Intelligence</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Powered by GPT-4o with personality
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <h3 className="font-semibold mb-2">💜 Adaptive</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Detects mood & adjusts personality
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <h3 className="font-semibold mb-2">🚀 Multi-View</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  7 different UI modes
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <h3 className="font-semibold mb-2">📊 Training Data</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Collects data for future model
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Render appropriate view */}
      {viewMode === 'fullscreen' && <FullscreenView />}
      {viewMode === 'sidebar-left' && <SidebarLeft />}
      {viewMode === 'sidebar-right' && <SidebarRight />}
      {viewMode === 'sidebar-bottom' && <SidebarBottom />}
      {viewMode === 'mobile' && (
        <div className="h-full w-full max-w-md mx-auto">
          <FullscreenView />
        </div>
      )}
      {viewMode === 'widget' && (
        <div className="h-full w-full flex items-center justify-center p-8">
          <div className="w-full max-w-xl h-[700px] rounded-2xl shadow-2xl overflow-hidden">
            <FullscreenView />
          </div>
        </div>
      )}
    </div>
  );
}
