export const scalarConfig = {
  darkMode: true,
  layout: 'modern' as const,
  theme: 'elysiajs' as const,
  proxyUrl: 'https://proxy.scalar.com',
  defaultOpenAllTags: true,
  showSidebar: true,
  withDefaultFonts: true,
  documentDownloadType: 'both' as const,
  orderSchemaPropertiesBy: 'alpha' as const,
  orderRequiredPropertiesFirst: true,
  customCss: `
    :root {
      --scalar-background-1: #0a0712;
      --scalar-background-2: #110d1f;
      --scalar-background-3: #1a1330;
      --scalar-background-accent: #00c9ff1a;
      --scalar-color-1: #f4f4f5;
      --scalar-color-2: #a1a1aa;
      --scalar-color-3: #71717a;
      --scalar-color-accent: #00c9ff;
      --scalar-border-color: rgba(255,255,255,0.08);
      --scalar-sidebar-background-1: #0d0a1a;
      --scalar-sidebar-color-1: #f4f4f5;
      --scalar-sidebar-color-2: #a1a1aa;
      --scalar-sidebar-border-color: rgba(255,255,255,0.08);
      --scalar-custom-header-height: 68px;
    }
    /* Top bar mirroring the terms page nav: brand left, back button and language toggle right. */
    .wapu-bar {
      position: sticky; top: 0; z-index: 1000; height: 68px;
      background: #0a0712; border-bottom: 1px solid rgba(255,255,255,0.08);
      font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    .wapu-bar-nav {
      width: min(1180px, calc(100% - 40px)); height: 100%; margin: 0 auto;
      display: flex; align-items: center; justify-content: space-between; gap: 24px;
    }
    .wapu-bar .wapu-brand {
      font-size: 28px; font-weight: 950; font-style: italic; letter-spacing: -0.02em; line-height: 1;
      color: #fff; text-decoration: none;
    }
    .wapu-bar .wapu-brand span { color: #f3537e; }
    .wapu-bar-actions { display: flex; align-items: center; gap: 4px; }
    .wapu-bar-actions a {
      border-radius: 999px; padding: 6px 12px; font-size: 14px; line-height: 20px; font-weight: 600;
      text-decoration: none; white-space: nowrap;
    }
    .wapu-bar-actions .wapu-back { margin-right: 4px; border: 1px solid #3e3e44; color: #fff; }
    .wapu-bar-actions .wapu-back:hover { background: rgba(255,255,255,0.1); }
    .wapu-bar-actions .wapu-lang { color: #d8d8da; }
    .wapu-bar-actions .wapu-lang:hover { color: #fff; }
    .wapu-bar-actions .wapu-lang[aria-current="page"] { background: #f8f46b; color: #000; }
    @media (max-width: 980px) { .wapu-bar-nav { width: calc(100% - 28px); } }
    @media (max-width: 560px) {
      .wapu-bar-nav { width: calc(100% - 20px); }
      .wapu-bar .wapu-brand { font-size: 24px; }
    }
  `,
}

const BACK_LABEL = { es: '← Volver a Wapu', en: '← Back to Wapu' }
const DOCS_PATH = { es: '/api-docs', en: '/api-docs/en' }

function topBar(lang: 'es' | 'en') {
  const toggle = (code: 'es' | 'en') =>
    `<a class="wapu-lang" href="${DOCS_PATH[code]}" hreflang="${code}"${
      code === lang ? ' aria-current="page"' : ''
    }>${code.toUpperCase()}</a>`
  return `<header class="wapu-bar"><nav class="wapu-bar-nav" aria-label="Main">
    <a class="wapu-brand" href="/">wap<span>u</span></a>
    <div class="wapu-bar-actions"><a class="wapu-back" href="/">${BACK_LABEL[lang]}</a>${toggle('es')}${toggle('en')}</div>
  </nav></header>`
}

// Wraps a Scalar handler so the page gets the Wapu top bar above the reference.
export function withWapuTopBar(handler: () => Response | Promise<Response>, lang: 'es' | 'en') {
  return async () => {
    const res = await handler()
    const html = (await res.text()).replace('<body>', `<body>${topBar(lang)}`)
    return new Response(html, {
      status: res.status,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    })
  }
}
