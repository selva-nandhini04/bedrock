import { img, head, cta, arrow } from '../layout.mjs';

const services = [
  ['tekla-modelling', 'office', 'Detailer building a steel model at his workstation', '3D Tekla modelling', 'Complete, coordinated Tekla Structures models: every member, connection and bolt in one place.'],
  ['steel-detailing', 'beams-blue', 'Bolted connection between a blue steel column and beam', 'Structural steel detailing', 'Main and miscellaneous steel detailed to the design, with connections that can be built and bolted on site.'],
  ['shop-drawings', 'welding', 'Welder joining a perforated steel plate', 'Fabrication shop drawings', 'Clear sheets with the cutting, drilling and welding information a fabrication shop needs.'],
  ['ga-erection', 'frame-crane', 'Multi-storey steel frame beside a tower crane', 'GA &amp; erection drawings', 'Plans, elevations and piece-marked erection drawings that tell the site crew what goes where.'],
  ['assembly-parts', 'grinding', 'Fabricator grinding a steel part', 'Assembly &amp; single-part drawings', 'Every shipping assembly and every plate, cleat and member, detailed on its own sheet.'],
  ['material-take-off', 'drawings', 'Engineer marking up technical drawings', 'Material take-off reports', 'Bills of material generated from the model, ready for procurement and costing.']
];

const steps = [
  ['blueprint', 'Stack of architectural and structural drawings', 'Project enquiry &amp; requirement analysis', 'We read your drawings, specification and programme, list anything missing, and agree scope and deliverables before work starts.'],
  ['engineer', 'Engineers planning on site', 'Resource &amp; team allocation', 'The job is split into packages and given to the right people, either our in-house detailers or a partner team, with one coordinator responsible for all of it.'],
  ['office', 'Detailer working on a 3D model', 'Tekla modelling &amp; detailing coordination', 'Members, connections and parts are modelled in Tekla Structures and merged into one coordinated model, with clashes resolved on screen.'],
  ['drawings', 'Drawings being checked by hand', 'Drawing review &amp; quality checks', 'Every drawing is checked against the model and the design before release, whichever team produced it.'],
  ['frame-blue', 'Blue steel frame of an industrial building under construction', 'Final deliverables &amp; submission', 'Models, drawings and reports are issued as one complete, revision-controlled package, ready for the shop floor.']
];

const sectors = [
  ['Pre-engineered buildings', ['frame-blue', 'hall', 'steel-roof']],
  ['Industrial plants', ['plant', 'pipes', 'factory']],
  ['Commercial frames', ['frame-crane', 'beams', 'cranes']],
  ['Infrastructure', ['bridge', 'tower', 'beams-blue']],
  ['Miscellaneous steel', ['welding', 'grinding', 'welder']]
];

const reel = [
  ['frame-blue', 'Blue steel portal frames of an industrial building', 'PEB building', 'Tekla model · GA &amp; erection drawings'],
  ['plant', 'Refinery steelwork and pipe racks', 'Process plant', 'Main &amp; misc. steel · Material take-off'],
  ['frame-crane', 'Multi-storey steel frame under construction', 'Multi-storey frame', 'Erection drawings · Assembly drawings'],
  ['hall', 'Steel roof of a long industrial hall', 'Industrial hall', 'Roof steel · Shop drawings'],
  ['bridge', 'Inside a steel truss bridge', 'Truss bridge', 'Assembly &amp; single-part drawings'],
  ['pipes', 'Industrial pipework, platforms and access steel', 'Platforms &amp; access steel', 'Misc. steel detailing']
];

const articles = [
  {
    id: 'tekla', im: 'office', alt: 'Detailer working in Tekla Structures',
    t: 'Why Tekla Structures sits at the centre of modern steel detailing',
    ex: 'A drawing set is only as reliable as the model behind it.',
    body: [
      'On a 2D job, every drawing is its own source of truth. Change a beam size and someone has to find and update every plan, section and shop drawing that shows it. Miss one, and the error turns up in the fabrication shop.',
      'Tekla Structures turns that around. The model is the source, and the drawings and reports are views of it. Update a member once and every sheet and material list that uses it changes with it. Connections are modelled as real plates, bolts and welds, so clashes show up on screen instead of on site.',
      'For fabricators this means fewer RFIs, quantities you can buy against, and drawings that agree with each other. For contractors it means erection drawings that match what is actually delivered. That is why we model every job in Tekla, even small ones.'
    ]
  },
  {
    id: 'main-misc', im: 'welding', alt: 'Welding a steel plate',
    t: 'Main steel and miscellaneous steel: what’s the difference?',
    ex: 'Two kinds of steel, detailed with different priorities.',
    body: [
      'Main steel is the primary structure: columns, beams, rafters, trusses and bracing that carry the building’s loads. Detailing it is about load paths, connection design, erection sequence and tolerance, because everything else depends on it being right.',
      'Miscellaneous steel is everything that makes the building usable: stairs, handrails, ladders, platforms, lintels, embeds and supports for equipment and services. The pieces are smaller and more varied, and they often meet other trades, so the detail work lies in fit, access and coordination.',
      'Many projects need both, and they interact. A platform has to land on the main frame, and a stair needs a sensible connection to the floor beams. Detailing both in one model keeps those interfaces consistent.'
    ]
  },
  {
    id: 'shop', im: 'drawings', alt: 'Shop drawings being checked',
    t: 'What makes a shop drawing ready for fabrication?',
    ex: 'Five things a fabricator looks for on every sheet.',
    body: [
      'A good shop drawing answers the fabricator’s questions before they are asked. First, complete geometry: overall lengths, cut angles and every hole located from a clear datum. Second, clear connection information: bolt sizes, grades and hole types, plus weld sizes and types shown with standard symbols.',
      'Third, consistent marks: assembly and part marks that match the erection drawings and the material list exactly. Fourth, the right material information: profile, grade, finish and quantity. Fifth, revision control: clouded changes and a revision history, so nobody builds from an out-of-date sheet.',
      'When those five are right, the shop can cut, drill and weld without stopping to ask, and that is what keeps a fabrication schedule on track.'
    ]
  }
];

export default {
  file: 'index.html',
  bodyClass: 'home',
  title: 'Bedrock Engineering Services | Structural Design & Tekla Steel Detailing',
  description: 'Bedrock Engineering Services delivers structural design support, 3D Tekla modelling, structural steel detailing, fabrication shop drawings, GA and erection drawings and material take-off reports.',
  keywords: 'structural design, structural engineering services, Tekla steel detailing, 3D Tekla modelling, fabrication shop drawings, GA and erection drawings, material take-off, PEB detailing',
  scripts: ['https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'],
  body: `
<section class="hero" id="hero">
  <canvas id="hero3d" aria-label="3D model of a steel-framed building made of points. Drag to rotate."></canvas>
  <div class="hero-in wrap">
    <p class="eyebrow hero-eyebrow" data-fade>Bedrock Engineering Services <span class="sep">·</span> <span class="rotator" data-rotate="Structural design|Steel detailing|Tekla modelling|Fabrication drawings">Structural design</span></p>
    <h1 class="hero-title lines">
      <span class="ln"><span>Engineering Stronger Foundations</span></span>
      <span class="ln"><span class="tone">Through Precision Structural Design</span></span>
    </h1>
    <div class="hero-foot">
      <p class="lead" data-fade>Bedrock Engineering Services delivers innovative structural engineering and design solutions, combining technical expertise with precision and reliability.</p>
      <div class="hero-ctas" data-fade>
        <a href="contact.html" class="btn btn-brand">Start a project${arrow}</a>
        <a href="services.html" class="btn btn-ghost">Our services</a>
      </div>
    </div>
  </div>
</section>

<section class="intro">
  <div class="wrap intro-grid">
    <div class="intro-img">${img('beams-blue', 'Bolted moment connection between a blue steel column and beam', 'reveal-img')}</div>
    <div class="intro-copy">
      <p class="eyebrow">About Bedrock</p>
      <p class="statement" data-words>Every fabricated beam starts as a line in a model. Our job is to make sure that line is right, so the steel that reaches site fits the first time.</p>
      <dl class="figures">
        <div><dt data-count="6">6</dt><dd>Core structural detailing services</dd></div>
        <div><dt data-count="5">5</dt><dd>Steps from enquiry to submission</dd></div>
        <div><dt data-count="2">2</dt><dd>Delivery routes: in-house &amp; partner</dd></div>
      </dl>
      <a href="about.html" class="link-arrow">More about Bedrock${arrow}</a>
    </div>
  </div>
</section>

<section class="showcase dark-band" id="services">
  <div class="wrap">
    ${head({ eyebrow: 'Structural engineering services', title: 'Everything a steel package needs, from model to material list.' })}
    <div class="show-grid">
      <ol class="show-list">
        ${services.map(([id, , , t, d], i) => `
        <li class="show-item${i ? '' : ' on'}" data-i="${i}">
          <a href="services.html#${id}">
            <span class="show-n">0${i + 1}</span>
            <span class="show-t">${t}</span>
            ${arrow}
          </a>
          <p>${d}</p>
        </li>`).join('')}
      </ol>
      <div class="show-media" aria-hidden="true">
        ${services.map(([, im, alt], i) => `<div class="ph show-img${i ? '' : ' on'}" data-i="${i}"><img src="img/${im}.jpg" alt="" loading="lazy"></div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="compare-sec">
  <div class="wrap">
    ${head({ eyebrow: 'Structural design to steel', title: 'From the drawing board to the steel frame.', sub: 'Drag the handle. What we resolve on paper and in the model is what gets built on site.' })}
  </div>
  <div class="wrap-wide">
    <div class="compare" data-compare style="--pos:50%">
      <div class="ph cmp-a"><img src="img/frame-blue.jpg" alt="Completed blue steel frame of an industrial building" loading="lazy"></div>
      <div class="ph cmp-b"><img src="img/plan.jpg" alt="Structural blueprint of a building plan" loading="lazy"></div>
      <span class="cmp-tag cmp-tag-b">Drawing</span><span class="cmp-tag cmp-tag-a">Steel</span>
      <input class="cmp-range" type="range" min="0" max="100" value="50" aria-label="Compare the drawing with the finished steel frame">
      <span class="cmp-handle" aria-hidden="true"><i></i></span>
    </div>
  </div>
</section>

<section class="stack-sec">
  <div class="wrap">
    ${head({ eyebrow: 'Design process', title: 'How a project moves through Bedrock.', sub: 'Five steps, the same on every job, so you always know where your project stands.' })}
    <div class="stack">
      ${steps.map(([im, alt, t, d], i) => `
      <article class="stack-card" style="--i:${i}">
        <div class="stack-copy">
          <span class="stack-n">Step ${i + 1} of 5</span>
          <h3>${t}</h3>
          <p>${d}</p>
        </div>
        ${img(im, alt, 'stack-img')}
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="why">
  <div class="wrap">
    ${head({ eyebrow: 'Why choose Bedrock', title: 'Built for fabricators who can’t afford rework.' })}
    <div class="bento">
      <article class="b b-photo b-tall">${img('engineer', 'Engineers reviewing drawings on site')}<div class="b-over"><h3>One point of contact</h3><p>A single Bedrock coordinator from first enquiry to final submission.</p></div></article>
      <article class="b b-num"><b data-count="1">1</b><h3>Review standard</h3><p>In-house or partner, every drawing passes the same Bedrock checks.</p></article>
      <article class="b b-text"><h3>Tekla-native team</h3><p>We work in the model rather than redrawing in 2D, so drawings, reports and quantities always agree.</p></article>
      <article class="b b-photo b-wide">${img('hall', 'Steel roof structure of a long industrial hall')}<div class="b-over"><h3>Any project size</h3><p>From a single platform to a complete plant.</p></div></article>
      <article class="b b-accent"><h3>Capacity that scales</h3><p>Partner teams add capacity when your programme tightens, under our coordination.</p></article>
      <article class="b b-text"><h3>Clear communication</h3><p>Early RFIs, short and honest status updates, and clearly marked revisions.</p></article>
    </div>
  </div>
</section>

<section class="industries dark-band">
  <div class="wrap">
    ${head({ eyebrow: 'Industries served', title: 'Steel for every kind of structure.' })}
  </div>
  <div class="flow-menu">
    ${sectors.map(([name, ims]) => `
    <a class="fm-row" href="about.html#sectors">
      <span class="fm-label">${name}</span>
      <span class="fm-strip" aria-hidden="true"><span class="fm-track">${[0, 1].map(() => ims.map((im) => `<span class="fm-chunk"><span>${name}</span><img src="img/${im}.jpg" alt="" loading="lazy"></span>`).join('')).join('')}</span></span>
    </a>`).join('')}
  </div>
</section>

<section class="reel-sec" id="projects">
  <div class="wrap reel-head">
    ${head({ eyebrow: 'Project portfolio', title: 'Structures we model and detail.' })}
    <p class="reel-hint" data-fade>Drag to explore <span aria-hidden="true">⟷</span></p>
  </div>
  <div class="reel" data-reel tabindex="0" aria-label="Project gallery, scroll horizontally">
    <div class="reel-track">
      ${reel.map(([im, alt, t, m]) => `
      <figure class="reel-item">
        ${img(im, alt, 'reel-img')}
        <figcaption><b>${t}</b><span>${m}</span></figcaption>
      </figure>`).join('')}
    </div>
  </div>
  <p class="wrap note">Representative photography. Client project views will be published as they are cleared.</p>
</section>

<section class="insights">
  <div class="wrap">
    ${head({ eyebrow: 'Knowledge centre', title: 'Notes from the detailing desk.' })}
    <div class="art-grid">
      ${articles.map((a, i) => `
      <article class="art${i === 0 ? ' art-lead' : ''}">
        <button class="art-open" data-dialog="art-${a.id}" aria-haspopup="dialog">
          ${img(a.im, a.alt, 'art-img')}
          <span class="art-meta">Insight · ${i === 0 ? '3' : '2'} min read</span>
          <h3>${a.t}</h3>
          <p>${a.ex}</p>
          <span class="link-arrow">Read article${arrow}</span>
        </button>
      </article>`).join('')}
    </div>
  </div>
  ${articles.map((a) => `
  <dialog class="art-dialog" id="art-${a.id}" aria-labelledby="art-${a.id}-t">
    <div class="art-doc">
      <button class="art-close" aria-label="Close article">×</button>
      ${img(a.im, a.alt, 'art-hero')}
      <p class="eyebrow">Insight</p>
      <h2 id="art-${a.id}-t">${a.t}</h2>
      ${a.body.map((p) => `<p>${p}</p>`).join('')}
      <a href="contact.html" class="btn btn-brand">Discuss your project${arrow}</a>
    </div>
  </dialog>`).join('')}
</section>

${cta({ image: 'steel-roof', alt: 'Steel roof framing lit by low sun', title: 'Let’s build your next project together.', text: 'Send us your drawings, scope and deadline. We’ll come back with a clear plan and a quote.' })}
`
};
