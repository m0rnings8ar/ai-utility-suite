'use client';

import { useEffect } from 'react';

export default function ErrorOverlayRemover() {
  useEffect(() => {
    // Remove Next.js error overlay and build watcher
    const removeOverlay = () => {
      // Remove by ID
      const buildWatcher = document.getElementById('__next-build-watcher');
      const devOverlay = document.getElementById('__next-dev-overlay');
      
      // Remove by tag name
      const portals = document.querySelectorAll('nextjs-portal');
      
      // Remove by data attributes
      const dialogs = document.querySelectorAll('[data-nextjs-dialog]');
      const dialogOverlays = document.querySelectorAll('[data-nextjs-dialog-overlay]');
      
      // Remove all found elements
      if (buildWatcher) buildWatcher.remove();
      if (devOverlay) devOverlay.remove();
      portals.forEach((portal) => portal.remove());
      dialogs.forEach((dialog) => dialog.remove());
      dialogOverlays.forEach((overlay) => overlay.remove());
    };

    // Remove immediately
    removeOverlay();

    // Watch for overlay creation and remove it
    const observer = new MutationObserver(() => {
      removeOverlay();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    // Also check periodically as a fallback
    const interval = setInterval(removeOverlay, 100);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);

  return null;
}

