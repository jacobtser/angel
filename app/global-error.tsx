'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const msg = String(error?.message || '');
  return (
    <html lang="en-GH">
      <body style={{ margin: 0, background: '#fbf7f0', color: '#18241f', fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ maxWidth: 560, width: '100%', background: '#fff', border: '1px solid #e5e0d5', borderRadius: 16, padding: 24 }}>
            <h2 style={{ margin: 0, fontSize: 24, lineHeight: 1.2 }}>Auntie Angel needs to reload</h2>
            <p style={{ marginTop: 12, color: '#5b655f', lineHeight: 1.6 }}>
              The app ran into a loading problem. Reloading usually fixes it, especially after an update.
            </p>
            {msg ? <pre style={{ whiteSpace: 'pre-wrap', fontSize: 12, color: '#7a746a', background: '#f7f3eb', padding: 12, borderRadius: 10 }}>{msg}</pre> : null}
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
      </body>
    </html>
  );
}
