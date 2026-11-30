import type { Metadata, Viewport } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/AppProviders';
import { AppShell } from '@/components/shell/AppShell';

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const body = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://auntieangel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Auntie Angel — a calmer way to prepare for WASSCE',
    template: '%s · Auntie Angel',
  },
  description:
    'An offline-first WASSCE study companion for English Language, Core Mathematics and Management in Living. Lessons, past questions, games and a Socratic tutor who helps you think.',
  applicationName: 'Auntie Angel',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'Auntie Angel',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    siteName: 'Auntie Angel',
    title: 'Auntie Angel — a calmer way to prepare for WASSCE',
    description:
      'English, Core Mathematics and Management in Living, taught in small steps, with a tutor who asks before she tells.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Auntie Angel — WASSCE study companion' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Auntie Angel — a calmer way to prepare for WASSCE',
    description:
      'An offline-first study companion for English Language, Core Mathematics and Management in Living.',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbf7f0' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1714' },
  ],
};

const themeBoot = `try {
  var raw = localStorage.getItem('auntie-angel:v1');
  var theme = raw ? ((JSON.parse(raw).settings || {}).theme || 'system') : 'system';
  var dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
} catch (error) {}`;

const chunkBoot = `(() => {
  var KEY = 'aa-chunk-recovery';
  function shouldRecover(msg, src) {
    var m = String(msg || '');
    var s = String(src || '');
    return /ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(m)
      || (/_next\\//.test(s) && /script|link/i.test(String(arguments && arguments[2] || '')));
  }
  async function recover() {
    try {
      if (sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, '1');
    } catch (e) { return; }
    try {
      if ('caches' in window) {
        var keys = await caches.keys();
        await Promise.all(keys.filter(function(k){return k.indexOf('auntie-angel-')===0;}).map(function(k){return caches.delete(k);}));
      }
      if ('serviceWorker' in navigator) {
        var regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(function(r){return r.unregister();}));
      }
    } catch (e) {}
    location.reload();
  }
  window.addEventListener('error', function(e) {
    var t = e && e.target;
    var src = t && (t.src || t.href) || '';
    if (src.indexOf('/_next/') !== -1) { recover(); return; }
    if (shouldRecover(e && e.message, src)) recover();
  }, true);
  window.addEventListener('unhandledrejection', function(e) {
    var r = e && e.reason;
    var msg = (r && (r.message || r.toString())) || '';
    if (shouldRecover(msg, '')) recover();
  });
  window.addEventListener('load', function(){ setTimeout(function(){ try{ sessionStorage.removeItem(KEY); }catch(e){} }, 4000); });
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GH" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: chunkBoot }} />
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body className="bg-paper font-sans text-ink antialiased">
        <AppProviders>
          <AppShell>{children}</AppShell>
        </AppProviders>
      </body>
    </html>
  );
}
