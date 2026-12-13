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
      --scalar-custom-header-height: 48px;
    }
    .back-to-wapu-bar {
      position: sticky; top: 0; z-index: 1000; height: 48px;
      display: flex; align-items: center; padding: 0 16px;
      background: #0a0712; border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .back-to-wapu-bar a {
      background: #f8f46b; color: #000; font: 700 14px/1 ui-sans-serif, system-ui, sans-serif;
      padding: 8px 14px; border-radius: 999px; text-decoration: none;
    }
    .back-to-wapu-bar a:hover { background: #fff98f; }
  `,
}

// Wraps a Scalar handler so the page gets a sticky "back to Wapu" bar above the reference.
export function withBackToWapu(handler: () => Response | Promise<Response>, label: string) {
  return async () => {
    const res = await handler()
    const html = (await res.text()).replace(
      '<body>',
      `<body><div class="back-to-wapu-bar"><a href="/">${label}</a></div>`,
    )
    return new Response(html, {
      status: res.status,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    })
  }
}
