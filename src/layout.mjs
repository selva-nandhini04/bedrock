// Shared layout: <head>, navigation, footer and reusable section builders.
export const SITE = {
  name: 'Bedrock Engineering Services',
  short: 'Bedrock',
  email: 'hello@bedrock.example',          // TODO: real email
  phone: '+91 75500 66823',
  phoneHref: '+917550066823',
  whatsapp: '917550066823',
  waText: 'Hello Bedrock Engineering Services, I would like to discuss a steel detailing project. Could you please get in touch?',
  address: 'Thandurai, Near Avadi, Chennai 600072',
  addressHtml: 'Bedrock Engineering Services<br>Thandurai, Near Avadi,<br>Chennai 600072',
  url: 'https://www.example.com'           // TODO: real domain (canonical / Open Graph)
};

export const NAV = [
  ['index.html', 'Home'],
  ['about.html', 'About'],
  ['services.html', 'Services'],
  ['execution.html', 'Project Execution'],
  ['contact.html', 'Contact']
];

const icon = {
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z"/></svg>'
};
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>';
export const arrow = '<svg class="ico-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

export function layout(page) {
  const { file, title, description, keywords, body, scripts = [], bodyClass = '' } = page;
  const navLinks = NAV.map(([href, label]) =>
    `<a href="${href}"${href === file ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE.name,
    slogan: 'Structural Design',
    description: 'Structural engineering and design support: 3D Tekla modelling, structural steel detailing, fabrication shop drawings, GA and erection drawings, assembly and single-part drawings and material take-off reports.',
    url: SITE.url,
    logo: `${SITE.url}/assets/logo-h-light.png`,
    image: `${SITE.url}/img/frame-blue.jpg`,
    email: SITE.email,
    telephone: SITE.phone,
    address: { '@type': 'PostalAddress', streetAddress: 'Thandurai, Near Avadi', addressLocality: 'Chennai', postalCode: '600072', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
    knowsAbout: ['Structural design', 'Tekla Structures', 'Structural steel detailing', 'Shop drawings', 'Erection drawings', 'Material take-off']
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${keywords ? `<meta name="keywords" content="${keywords}">` : ''}
<meta name="claude:search" content="Five-page website for Bedrock Engineering Services, a structural design and Tekla steel detailing company. Editorial layouts with full-bleed engineering photography, a home hero where a 3D steel building forms from dots, a blueprint-to-steel comparison slider, stacking process cards, a pinned service sequence, tilting industry cards with a pixel reveal, a 3D curved project carousel, and light and dark themes.">
<link rel="canonical" href="${SITE.url}/${file === 'index.html' ? '' : file}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${SITE.url}/img/frame-blue.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a2152">
<link rel="icon" href="assets/favicon.ico?v=4" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png?v=4">
<link rel="icon" type="image/png" sizes="512x512" href="assets/favicon-512.png?v=4">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png?v=4">
<script>try{var t=localStorage.getItem('bes-theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){document.documentElement.dataset.theme='light'}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Inter+Tight:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/site.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body class="${bodyClass}">
<div class="curtain" aria-hidden="true"><img src="assets/mark-dark.png?v=4" alt=""></div>
<a class="skip" href="#main">Skip to content</a>

<header class="nav" id="nav">
  <div class="nav-in">
    <a href="index.html" class="logo" aria-label="${SITE.name}, home">
      <img class="logo-light" src="assets/logo-h-light.png?v=4" alt="${SITE.name}" width="1327" height="200">
      <img class="logo-dark" src="assets/logo-h-dark.png?v=4" alt="" width="1327" height="200">
    </a>
    <nav class="nav-links" aria-label="Main"><span class="pill" aria-hidden="true"></span>${navLinks}</nav>
    <div class="nav-tools">
      <a class="wa-btn" href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.waText)}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${waIcon}</a>
      <button class="theme-btn" id="themeBtn" aria-label="Switch between light and dark theme">${icon.sun}${icon.moon}</button>
      <a href="contact.html" class="btn btn-sm btn-brand">Project enquiry</a>
      <button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="sheet"><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="sheet-menu" id="sheet" aria-hidden="true">
  <nav aria-label="Mobile">${NAV.map(([href, label], i) => `<a href="${href}"${href === file ? ' aria-current="page"' : ''}><small>0${i + 1}</small>${label}</a>`).join('')}</nav>
  <a href="contact.html" class="btn btn-brand btn-block">Project enquiry</a>
</div>

<main id="main">
${body}
</main>

<footer class="footer">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">
        <img class="logo-light" src="assets/logo-h-light.png?v=4" alt="${SITE.name}" width="1327" height="200" loading="lazy">
        <img class="logo-dark" src="assets/logo-h-dark.png?v=4" alt="" width="1327" height="200" loading="lazy">
      </div>
      <div class="foot-cols">
        <div><h3>Company</h3>${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</div>
        <div><h3>Services</h3>
          <a href="services.html#tekla-modelling">3D Tekla modelling</a>
          <a href="services.html#steel-detailing">Structural steel detailing</a>
          <a href="services.html#shop-drawings">Fabrication shop drawings</a>
          <a href="services.html#ga-erection">GA &amp; erection drawings</a>
          <a href="services.html#assembly-parts">Assembly &amp; single-part drawings</a>
          <a href="services.html#material-take-off">Material take-off reports</a>
        </div>
        <div><h3>Contact</h3>
          <a href="mailto:${SITE.email}">${SITE.email}</a>
          <a href="tel:${SITE.phoneHref}">${SITE.phone}</a>
          <a href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.waText)}" target="_blank" rel="noopener">WhatsApp us</a>
          <p>${SITE.addressHtml}</p>
        </div>
      </div>
    </div>
    <div class="foot-bottom">
      <p>© <span data-year>2026</span> ${SITE.name}. Structural design &amp; steel detailing.</p>
    </div>
  </div>
</footer>

${scripts.map((s) => `<script src="${s}"></script>`).join('\n')}
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js"></script>
<script src="js/site.js"></script>
${bodyClass.includes('home') ? '<script src="js/hero3d.js"></script>' : ''}
</body>
</html>
`;
}

/* ---------- reusable builders ---------- */
export const img = (name, alt, cls = '', extra = '') =>
  `<div class="ph ${cls}" ${extra}><img src="img/${name}.jpg" alt="${alt}" loading="lazy" decoding="async"></div>`;

/* Page hero: full-bleed photograph revealed tile by tile, title set on two lines. */
export const pageHero = ({ image, alt, eyebrow, lines, text, small = false }) => `
<section class="phero${small ? ' phero-sm' : ''}" data-hero>
  <div class="phero-media ph" data-hero-media><img src="img/${image}.jpg" alt="${alt}" fetchpriority="high"></div>
  <div class="tiles" aria-hidden="true">${'<i></i>'.repeat(24)}</div>
  <div class="phero-shade"></div>
  <div class="phero-copy wrap">
    <p class="eyebrow light">${eyebrow}</p>
    <h1 class="lines">${lines.map((l) => `<span class="ln"><span>${l}</span></span>`).join('')}</h1>
    <p class="lead" data-fade>${text}</p>
  </div>
</section>`;

/* Section heading: eyebrow + title revealed as a block (no word splitting). */
export const head = ({ eyebrow, title, sub = '', cls = '' }) => `
<div class="head ${cls}">
  <p class="eyebrow">${eyebrow}</p>
  <h2 data-rise>${title}</h2>
  ${sub ? `<p class="sub" data-fade>${sub}</p>` : ''}
</div>`;

/* Closing CTA: an inset photo that expands to full width as you scroll (scroll mask). */
export const cta = ({ image, alt, title, text, button = 'Start a project', href = 'contact.html' }) => `
<section class="cta" data-mask>
  <div class="cta-frame">
    <div class="ph cta-media"><img src="img/${image}.jpg" alt="${alt}" loading="lazy"></div>
    <div class="cta-shade"></div>
    <div class="cta-copy wrap">
      <h2 data-rise>${title}</h2>
      <p data-fade>${text}</p>
      <a href="${href}" class="btn btn-light" data-fade>${button}${arrow}</a>
    </div>
  </div>
</section>`;

export const faq = (items) => `<div class="faq-list">${items.map(([q, a], i) => `
  <div class="qa">
    <button class="q" aria-expanded="false" aria-controls="faq-a${i}" id="faq-q${i}"><span>${q}</span><i class="pm" aria-hidden="true"></i></button>
    <div class="a" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><div><p>${a}</p></div></div>
  </div>`).join('')}</div>`;
