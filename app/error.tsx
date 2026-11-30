'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Chunk/load failures after a deploy often need a clean reload.
    const msg = String(error?.message || '');
    const isChunk =
      msg.includes('ChunkLoadError') ||
      msg.includes('Loading chunk') ||
      msg.includes('Failed to fetch dynamically imported module') ||
      msg.includes('Importing a module script failed');
    if (isChunk) {
      try {
        const key = 'aa-chunk-recovery';
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, '1');
          void (async () => {
            try {
              if ('caches' in window) {
                const keys = await caches.keys();
                await Promise.all(keys.filter((k) => k.startsWith('auntie-angel-')).map((k) => caches.delete(k)));
              }
              if ('serviceWorker' in navigator) {
                const regs = await navigator.serviceWorker.getRegistrations();
                await Promise.all(regs.map((r) => r.unregister()));
              }
            } finally {
              window.location.reload();
            }
          })();
          return;
        }
      } catch {
        // fall through to UI
      }
    }
  }, [error]);

  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ maxWidth: 560, width: '100%', background: '#fff', border: '1px solid #e5e0d5', borderRadius: 16, padding: 24, fontFamily: 'system-ui, sans-serif', color: '#18241f' }}>
        <h2 style={{ margin: 0, fontSize: 24, lineHeight: 1.2 }}>Something went wrong</h2>
        <p style={{ marginTop: 12, color: '#5b655f', lineHeight: 1.6 }}>
          Auntie Angel hit a loading problem. This can happen after an update. Reloading usually fixes it.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ background: '#18241f', color: '#fff', border: 0, borderRadius: 10, padding: '10px 14px', fontWeight: 600, cursor: 'pointer' }}
          >
            Reload app
          </button>
          <button
            type="button"
            onClick={() => reset()}
            style={{ background: '#f3efe6', color: '#18241f', border: '1px solid #e5e0d5', borderRadius: 10, padding: '10px 14px', fontWeight: 600, cursor: 'pointer' }}
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}
