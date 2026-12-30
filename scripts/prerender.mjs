import { createServer } from 'vite';
import { renderToString } from 'react-dom/server';
import React, { StrictMode } from 'react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const routes = [
  { route: '/', title: 'Nathan Scales Marketing | Digital Experiences, Growth & Business Systems', description: 'An independent digital studio in Kampala, Uganda. We bring strategy, websites, digital growth and custom business technology together to help ambitious organisations move forward.' },
  { route: '/services', title: 'Services | Websites, Digital Growth & Business Systems | Nathan Scales', description: 'Explore website strategy and design, digital growth and lead systems, custom software, and workflow automation from Nathan Scales Marketing.' },
  { route: '/work', title: 'Selected Work & Explorations | Nathan Scales Marketing', description: 'Explore selected internal systems and concept directions across digital experiences, growth systems and business technology from Nathan Scales Marketing.' },
  { route: '/about', title: 'About Nathan Scales Marketing | Independent Digital Studio', description: 'Meet Nathan Scales Marketing, an independent creative and technology-minded studio led by Nathan Tendo in Kampala, Uganda.' },
  { route: '/contact', title: 'Contact Nathan Scales Marketing | Start a Project', description: 'Start a conversation with Nathan Scales Marketing about a website, digital growth project, custom software or business system.' },
  { route: '/privacy', title: 'Privacy Policy | Nathan Scales Marketing', description: 'Read how Nathan Scales Marketing collects, uses and protects information when you visit the website or submit a project enquiry.' },
  { route: '/audit', title: 'Free Business Website & Digital Presence Audit | Nathan Scales', description: 'Request a practical review of your website performance, search visibility and customer enquiry journey from Nathan Scales Marketing.' },
  { route: '/promo', title: 'Christmas Offer | Nathan Scales Marketing', description: 'Claim the private Christmas offer from Nathan Scales Marketing by verifying your email address.', noindex: true },
];

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function withMetadata(html, route) {
  const canonical = 'https://nathanscales.vercel.app' + (route.route === '/' ? '/' : route.route);
  let output = html.replace(/<title>[^<]*<\/title>/i, '<title>' + escapeHtml(route.title) + '</title>');
  const metadata = [
    '<meta name="description" content="' + escapeHtml(route.description) + '" />',
    '<link rel="canonical" href="' + canonical + '" />',
    '<meta name="robots" content="' + (route.noindex ? 'noindex, nofollow, noarchive, nosnippet' : 'index, follow, max-image-preview:large') + '" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Nathan Scales Marketing" />',
    '<meta property="og:title" content="' + escapeHtml(route.title) + '" />',
    '<meta property="og:description" content="' + escapeHtml(route.description) + '" />',
    '<meta property="og:url" content="' + canonical + '" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:title" content="' + escapeHtml(route.title) + '" />',
    '<meta name="twitter:description" content="' + escapeHtml(route.description) + '" />',
  ];
  if (route.route === '/') {
    metadata.push(
      '<script type="application/ld+json">' +
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Nathan Scales Marketing',
        alternateName: 'Nathan Scales',
        url: canonical,
      }) +
      '</script>'
    );
  }
  const metadataHtml = metadata.join('\n    ');
  output = output.replace(/\s*<meta property="og:title"[^>]*\/>/i, '');
  output = output.replace(/\s*<meta property="og:description"[^>]*\/>/i, '');
  output = output.replace(/\s*<meta property="og:url"[^>]*\/>/i, '');
  output = output.replace(/\s*<meta name="twitter:card"[^>]*\/>/i, '');
  output = output.replace('</head>', '    ' + metadataHtml + '\n  </head>');
  return output;
}

const root = process.cwd();
const distIndex = path.join(root, 'dist', 'index.html');
const shell = await readFile(distIndex, 'utf8');
const vite = await createServer({
  configFile: path.join(root, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  for (const route of routes) {
    globalThis.window = { location: { pathname: route.route } };
    const markup = renderToString(React.createElement(StrictMode, null, React.createElement(App)));
    const html = withMetadata(shell.replace('<div id="root"></div>', '<div id="root">' + markup + '</div>'), route);
    const destination = route.route === '/'
      ? distIndex
      : path.join(root, 'dist', route.route.slice(1), 'index.html');
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, html, 'utf8');
    console.log('Prerendered ' + route.route + ' -> ' + path.relative(root, destination));
  }

  const adminDir = path.join(root, 'dist', 'studio-console-admin-jinja');
  await mkdir(adminDir, { recursive: true });
  const adminShell = shell
    .replace(/<title>[^<]*<\/title>/i, '<title>Private dashboard | Nathan Scales Marketing</title>')
    .replace('</head>', '<meta name="robots" content="noindex, nofollow, noarchive, nosnippet" /></head>');
  await writeFile(path.join(adminDir, 'index.html'), adminShell, 'utf8');

  globalThis.window = { location: { pathname: '/studio-console-admin-jinja/promos' } };
  const promoAdminMarkup = renderToString(React.createElement(StrictMode, null, React.createElement(App)));
  const promoAdminShell = adminShell.replace(/<title>[^<]*<\/title>/i, '<title>Christmas promo registrations | Nathan Scales Marketing</title>');
  const promoAdminHtml = promoAdminShell.replace('<div id="root"></div>', '<div id="root">' + promoAdminMarkup + '</div>');
  const promoAdminDir = path.join(adminDir, 'promos');
  await mkdir(promoAdminDir, { recursive: true });
  await writeFile(path.join(promoAdminDir, 'index.html'), promoAdminHtml, 'utf8');
} finally {
  delete globalThis.window;
  await vite.close();
}
