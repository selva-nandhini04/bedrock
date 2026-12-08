import { SITE, img, head, pageHero, cta, arrow } from '../layout.mjs';

const caps = [
  ['Main steel structures', 'Columns, beams, rafters, trusses, portal frames and bracing systems.', 'frame-blue'],
  ['Miscellaneous steel', 'Stairs, handrails, ladders, platforms, lintels and equipment supports.', 'welding'],
  ['Pre-engineered buildings', 'Portal frames, purlins, girts, sag rods and bracing for clear-span buildings.', 'hall'],
  ['Industrial structures', 'Pipe racks, process platforms, access steel and plant structures.', 'plant'],
  ['Connection detailing', 'Bolted and welded connections, base plates, splices and end plates.', 'beams-blue'],
  ['Drawings &amp; reports', 'Shop, GA, erection, assembly and single-part drawings, plus material take-off.', 'drawings']
];

const sectors = [
  ['frame-blue', 'Blue steel portal frames of a building under construction', 'Pre-engineered buildings', 'Warehouses, sheds and clear-span buildings.'],
  ['plant', 'Refinery steel structures', 'Industrial &amp; plant', 'Platforms, pipe racks and equipment supports.'],
  ['frame-crane', 'Multi-storey steel frame under construction', 'Commercial', 'Multi-storey frames and large roofs.'],
  ['steel-roof', 'Steel roof framing', 'Residential', 'Steel-framed homes and residential blocks.'],
  ['bridge', 'Steel truss bridge', 'Infrastructure', 'Trusses, foot-over bridges and long spans.']
];

const checks = [
  ['Design check', 'The model is checked against the design drawings and specification.'],
  ['Connection review', 'Connections are reviewed for bolt spacing, edge distances and access.'],
  ['Clash detection', 'Clash checks are run across the full Tekla model.'],
  ['Drawing check', 'Every drawing is cross-checked against the model before release.'],
  ['Quantity reconciliation', 'Material lists are reconciled with assembly and part counts.'],
  ['Revision control', 'Revisions are logged, clouded and clearly communicated.']
];

export default {
  file: 'about.html',
  title: 'About Bedrock Engineering Services | Structural Design & Steel Detailing Company',
  description: 'Bedrock Engineering Services is a structural design and steel detailing company built around Tekla Structures. Our mission, capabilities, industries served and quality assurance.',
  keywords: 'structural engineering company, steel detailing company, Tekla detailing company, structural design services, engineering capabilities, industries served',
  body: `
${pageHero({ image: 'frame-crane', alt: 'Multi-storey steel frame under construction beside a tower crane', eyebrow: 'About Bedrock', lines: ['Built on accuracy.', 'Run with accountability.'], text: 'A structural design and steel detailing company working in Tekla Structures, set up to give fabricators and contractors drawings they can trust.' })}

<section class="editorial">
  <div class="wrap ed-grid">
    <div class="ed-side"><p class="eyebrow">Who we are</p></div>
    <div class="ed-main">
      <p class="ed-lead" data-rise>Bedrock Engineering Services was set up for one reason: structural drawings should arrive ready to use.</p>
      <div class="ed-cols">
        <p data-fade>Too many fabrication shops lose days to missing dimensions, unclear connections and material lists that don’t add up. We work to stop that before it starts, by modelling every structure properly in Tekla Structures and checking every drawing before it leaves our desk.</p>
        <p data-fade>The name is deliberate. Bedrock is the layer everything else stands on, and that is how we see structural detailing: the foundation the rest of a steel package is built on. It is also why one Bedrock coordinator stays responsible for every project, from the first enquiry to the final submission.</p>
      </div>
    </div>
  </div>
  <div class="wrap-wide ed-images">
    ${img('drawings', 'Engineer marking up structural drawings', 'ed-a reveal-img')}
    ${img('office', 'Detailer working on a Tekla model', 'ed-b reveal-img')}
  </div>
</section>

<section class="mv dark-band">
  <div class="wrap mv-grid">
    <div class="mv-block">
      <p class="eyebrow">Our mission</p>
      <p class="mv-text" data-blur>To deliver accurate, buildable structural designs and steel detailing that save our clients time and rework, through careful engineering, clear communication and dependable delivery.</p>
    </div>
    <div class="mv-block">
      <p class="eyebrow">Our vision</p>
      <p class="mv-text" data-blur>To be the detailing partner fabricators and contractors trust first, known for precision, accountability and drawings that work the first time.</p>
    </div>
  </div>
</section>

<section class="caps">
  <div class="wrap">
    ${head({ eyebrow: 'Engineering capabilities', title: 'What we model and detail.', sub: 'Hover over a capability to see it in steel.' })}
    <ul class="cap-list" data-preview>
      ${caps.map(([t, d, im], i) => `
      <li class="cap" data-img="img/${im}.jpg">
        <span class="cap-n">0${i + 1}</span>
        <h3>${t}</h3>
        <p>${d}</p>
      </li>`).join('')}
    </ul>
    <div class="cap-preview" aria-hidden="true"><img alt=""></div>
  </div>
</section>

<section class="software">
  <div class="wrap">
    <p class="eyebrow">Software &amp; technical expertise</p>
    <p class="type-img" aria-label="Tekla Structures" style="--img:url('img/beams.jpg')">Tekla</p>
    <div class="soft-grid">
      <p class="soft-lead" data-fade>Every Bedrock project is modelled in Tekla Structures. One model holds the geometry, connections and parts, so the drawings and reports taken from it are consistent by design.</p>
      <ul class="soft-list" data-fade>
        <li><b>3D structural models</b><span>Members, connections, bolts and welds</span></li>
        <li><b>Drawings from the model</b><span>Shop, GA, erection, assembly and single-part drawings</span></li>
        <li><b>Reports from the model</b><span>Material take-off, bolt and part lists</span></li>
        <li><b>Model coordination</b><span>Clash checks and model sharing with other trades</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="sectors" id="sectors">
  <div class="wrap">
    ${head({ eyebrow: 'Industries served', title: 'From a single platform to a full plant.' })}
  </div>
  <div class="wrap-wide">
    <div class="xgrid">
      ${sectors.map(([im, alt, t, d], i) => `
      <article class="xpanel${i ? '' : ' open'}" tabindex="0">
        ${img(im, alt, 'xp-img')}
        <div class="xp-shade"></div>
        <div class="xp-copy"><h3>${t}</h3><p>${d}</p></div>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="qa-sec dark-band">
  <div class="wrap qa-grid">
    <div class="qa-side">
      ${head({ eyebrow: 'Quality assurance', title: 'Checked before it leaves our desk.', sub: 'Every package goes through the same Bedrock review, whether it was modelled by our own team or by a partner.' })}
      ${img('grinding', 'Fabricator working on a steel part', 'qa-img reveal-img')}
    </div>
    <ol class="qa-line" data-line>
      <span class="qa-progress" aria-hidden="true"><i></i></span>
      ${checks.map(([t, d], i) => `<li><span class="qa-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

<section class="join">
  <div class="wrap join-grid">
    ${img('engineer', 'Engineers discussing a project on site', 'join-img reveal-img')}
    <div class="join-copy">
      <p class="eyebrow">Careers &amp; partners</p>
      <h2 data-rise>Work with Bedrock.</h2>
      <p data-fade>We are always glad to hear from skilled Tekla detailers and checkers, and from detailing teams who want to deliver work under the Bedrock standard as partners.</p>
      <div class="join-links" data-fade>
        <a href="mailto:${SITE.email}?subject=Careers" class="link-arrow">Send us your CV${arrow}</a>
        <a href="mailto:${SITE.email}?subject=Partner%20team" class="link-arrow">Become a partner team${arrow}</a>
      </div>
    </div>
  </div>
</section>

${cta({ image: 'cranes', alt: 'Tower cranes against a blue sky', title: 'Have a structure that needs detailing?', text: 'Tell us about the structure, the code and your deadline. We’ll tell you how we would approach it.' })}
`
};
