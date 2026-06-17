'use client';

import { useEffect } from 'react';

export function DevIndicatorRemover() {
  useEffect(() => {
    function removeDevIndicator() {
      const selectors = [
        '#devtools-indicator',
        '[data-nextjs-toast]',
        '[data-nextjs-dev-tools-button]',
        '[data-next-badge]',
        '[data-next-badge-root]',
        '.nextjs-toast',
        '#next-logo',
        '[data-next-mark]',
        '[aria-label="Open Next.js Dev Tools"]',
      ];

      selectors.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el) => {
          // Hide it first
          (el as HTMLElement).style.display = 'none';
          (el as HTMLElement).style.visibility = 'hidden';
          (el as HTMLElement).style.opacity = '0';
          (el as HTMLElement).style.pointerEvents = 'none';
          
          // Then remove it
          if (el && el.parentNode) {
            el.parentNode.removeChild(el);
          }
        });
      });

      // Also remove parent containers
      const parents = document.querySelectorAll('[data-next-badge-root]');
      parents.forEach((parent) => {
        (parent as HTMLElement).style.display = 'none';
        if (parent.parentNode) {
          parent.parentNode.removeChild(parent);
        }
      });
    }

    // Run immediately
    removeDevIndicator();

    // Run aggressively every 50ms
    const interval = setInterval(removeDevIndicator, 50);

    // Run on DOM changes
    const observer = new MutationObserver(() => {
      removeDevIndicator();
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-next-badge-root', 'data-nextjs-toast'],
    });

    return () => {
      clearInterval(interval);
      observer.disconnect();
    };
  }, []);

  return null;
}
