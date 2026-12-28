import { defineConfig } from 'vite'
import { services } from './services.mjs'

const root = 'https://www.changjianinterbuild.com/'
const brand = 'Changjian Interbuild Systems'
const arrow = '<span class="arrow" aria-hidden="true"></span>'
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function metadata(page) {
  const url = page ? root + page.slug + '/' : root
  const title = escape(page ? page.name + ' | Changjian' : 'Interior Fit-Outs & Material Supplier | Changjian Interbuild Systems')
  const description = escape(page?.intro ?? 'Contact Changjian Interbuild Systems for home interiors, commercial fit-outs, gypsum boards, plywood, kitchen fittings, bathroom fixtures and sanitaryware.')
  const org = { '@id': root + '#company' }
  const graph = page ? [
    { '@type': 'Service', name: page.name, url, description: page.intro, provider: { ...org, '@type': 'Organization', name: brand, url: root } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: root },
      { '@type': 'ListItem', position: 2, name: page.name, item: url }
    ] }
  ] : [
    { '@type': 'WebSite', name: brand, url, publisher: org },
    { ...org, '@type': 'Organization', name: brand, url, email: 'soujanya@changjianinterbuild.com', contactPoint: {
      '@type': 'ContactPoint', contactType: 'sales', url: 'https://wa.me/917678051141'
    } }
  ]
  return `<title>${title}</title>
<link rel="canonical" href="${url}">
<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${brand}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${root}og-image.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>\n`
}

function render(html, page) {
  if (page) {
    html = html.replace(/<header>.*?<\/header>/s, header =>
      header.replaceAll('href="#', 'href="/#').replace('href="/#quote"', 'href="#quote"'))
      .replace(/<main>.*?<!-- directory -->/s, `<main>
<section class="hero detail"><div class="hero-inner">
<a class="label" href="/">Home / Changjian</a>
<h1>${page.name}</h1><p>${page.intro}</p>
<div class="actions"><a class="btn primary" href="#quote">Request a Quote ${arrow}</a>
<a class="btn outline" href="https://wa.me/917678051141?text=${encodeURIComponent('Please send me details about ' + page.name)}">WhatsApp</a></div>
</div></section>
<section class="split guide"><div><div class="label">Project planning</div><h2>${page.heading}</h2></div>
<div><p>${page.advice}</p><h3>What to include in your enquiry</h3><p>${page.brief}</p>
<a href="#quote">Check availability for your location</a></div></section>
<!-- directory -->`)
      .replace(/<section id="sectors">.*?(?=<section class="split" id="quote")/s, '')
      .replace("data.get('scope')", JSON.stringify(page.name + ' — ') + " + data.get('scope')")
  }
  const links = services.filter(item => item !== page).map(item =>
    `<a href="/${item.slug}/">${item.name}${arrow}</a>`).join('\n')
  return html.replace('<!-- metadata -->', metadata(page))
    .replace('<!-- directory -->', `<section class="directory">
<div class="label">Changjian Interbuild Systems</div>
<h2>${page ? 'Related materials and services' : 'Find materials and interior services'}</h2>
<div class="catalogue">${links}</div></section>`)
}

export default defineConfig({
  plugins: [{
    name: 'service-pages',
    enforce: 'post',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const path = ctx.originalUrl ?? ctx.path
        return render(html, services.find(page => path.startsWith('/' + page.slug + '/')))
      }
    },
    generateBundle(_, bundle) {
      const home = bundle['index.html'].source
      for (const page of services) {
        // Reuse Vite's final asset URLs and shared page chrome.
        const template = home.replace(metadata(), '<!-- metadata -->')
          .replace(/<section class="directory">.*?<\/section>/s, '<!-- directory -->')
        const source = render(template, page)
        if (!source.includes('href="' + root + page.slug + '/"')) this.error('Missing canonical for ' + page.slug)
        this.emitFile({type:'asset',fileName:page.slug + '/index.html',source})
      }
      const urls = [root, ...services.map(page => root + page.slug + '/')]
      this.emitFile({type:'asset',fileName:'sitemap.xml',source:
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        urls.map(url => '<url><loc>' + url + '</loc></url>').join('\n') + '\n</urlset>'})
    }
  }]
})
