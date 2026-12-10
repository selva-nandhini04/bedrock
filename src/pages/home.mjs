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
  ['frame-blue', 'Blue steel portal frames of a warehouse under construction', 'Pre-engineered buildings', 'Warehouses, factories and sheds built on portal frames.', ['Portal frames', 'Purlins &amp; girts', 'Bracing', 'Anchor bolt plans']],
  ['plant', 'Refinery steelwork and pipe racks', 'Industrial plants', 'Steel that carries pipes, equipment and the people who maintain them.', ['Pipe racks', 'Equipment supports', 'Platforms', 'Stairs &amp; ladders']],
  ['frame-crane', 'Multi-storey steel frame beside a tower crane', 'Commercial buildings', 'Multi-storey frames for offices, retail and mixed use.', ['Columns &amp; beams', 'Moment connections', 'Deck edge steel', 'Roof steel']],
  ['bridge', 'Inside a steel truss bridge', 'Infrastructure', 'Trusses, towers and gantries where every splice counts.', ['Trusses', 'Towers', 'Gantries', 'Splices &amp; bearings']],
  ['welding', 'Welder joining a perforated steel plate', 'Miscellaneous steel', 'The smaller pieces that make a building usable and safe.', ['Stairs', 'Handrails', 'Ladders', 'Embeds &amp; lintels']]
];

const reel = [
  ['frame-blue', 'Blue steel portal frames of an industrial building', 'PEB building', 'Tekla model · GA &amp; erection drawings'],
  ['plant', 'Refinery steelwork and pipe racks', 'Process plant', 'Main &amp; misc. steel · Material take-off'],
  ['frame-crane', 'Multi-storey steel frame under construction', 'Multi-storey frame', 'Erection drawings · Assembly drawings'],
  ['hall', 'Steel roof of a long industrial hall', 'Industrial hall', 'Roof steel · Shop drawings'],
  ['bridge', 'Inside a steel truss bridge', 'Truss bridge', 'Assembly &amp; single-part drawings'],
  ['pipes', 'Industrial pipework, platforms and access steel', 'Platforms &amp; access steel', 'Misc. steel detailing']
];


export default {
  file: 'index.html',
  bodyClass: 'home',
  title: 'Bedrock Engineering Services | Steel Detailing, Tekla Modelling & Shop Drawings',
  description: 'Bedrock Engineering Services specialises in high-quality steel detailing: accurate 3D Tekla models, fabrication shop drawings, GA and erection drawings and material take-off reports, delivered on time at competitive prices.',
  keywords: 'steel detailing services, structural steel detailing, Tekla steel detailing, 3D Tekla modelling, fabrication shop drawings, GA and erection drawings, material take-off, PEB detailing',
  scripts: ['https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'],
  body: `
<section class="hero" id="hero">
  <canvas id="hero3d" aria-label="3D model of a steel-framed building made of points. Drag to rotate."></canvas>
  <div class="hero-in wrap">
    <p class="eyebrow hero-eyebrow" data-fade>Bedrock Engineering Services <span class="sep">·</span> <span class="rotator" data-rotate="Steel detailing|Tekla modelling|Shop drawings|Erection drawings">Steel detailing</span></p>
    <h1 class="hero-title lines">
      <span class="ln"><span>Engineering Precision.</span></span>
      <span class="ln"><span class="tone">Delivering Excellence</span></span>
      <span class="ln"><span class="tone">in Steel Detailing.</span></span>
    </h1>
    <div class="hero-foot">
      <p class="lead" data-fade>Bedrock Engineering Services specialises in high-quality steel detailing services, delivering accurate and reliable detailing solutions for structural steel projects. We are committed to meeting client requirements through precision, quality workmanship, timely delivery and competitive pricing.</p>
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
        <div><dt data-count="6">6</dt><dd>Core steel detailing services</dd></div>
        <div><dt data-count="5">5</dt><dd>Steps from enquiry to submission</dd></div>
        <div><dt data-count="2">2</dt><dd>Delivery routes: in-house &amp; partner</dd></div>
      </dl>
      <a href="about.html" class="link-arrow">More about Bedrock${arrow}</a>
    </div>
  </div>
</section>

<section class="ss dark-band" id="services" data-ss>
  <div class="ss-pin">
    <div class="wrap ss-in">
      <div class="ss-top">
        ${head({ eyebrow: 'Steel detailing services', title: 'Everything a steel package needs.' })}
        <p class="ss-count" aria-hidden="true"><b class="ss-cur">01</b><span>/ 0${services.length}</span></p>
      </div>
      <div class="ss-stage">
        ${services.map(([id, im, alt, t, d], i) => `
        <article class="ss-slide${i ? '' : ' on'}" data-i="${i}">
          <div class="ss-copy">
            <span class="ss-n">0${i + 1}</span>
            <h3 class="ss-t">${t}</h3>
            <p>${d}</p>
            <a href="services.html#${id}" class="link-arrow">Explore this service${arrow}</a>
          </div>
          ${img(im, alt, 'ss-img')}
        </article>`).join('')}
      </div>
      <ol class="ss-rail" aria-label="Services">
        ${services.map(([, , , t], i) => `<li><button type="button" data-go="${i}"${i ? '' : ' aria-current="true"'}><span>0${i + 1}</span>${t.replace(' &amp; ', ' &amp; ')}<i><b></b></i></button></li>`).join('')}
      </ol>
    </div>
  </div>
</section>

<section class="compare-sec">
  <div class="wrap">
    ${head({ eyebrow: 'Drawing to steel', title: 'From the drawing board to the steel frame.', sub: 'Drag the handle. What we resolve on paper and in the model is what gets built on site.' })}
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
    ${head({ eyebrow: 'Detailing process', title: 'How a project moves through Bedrock.', sub: 'Five steps, the same on every job, so you always know where your project stands.' })}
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
      <article class="b b-accent"><h3>Experienced partner talent</h3><p>When your programme tightens, we bring in skilled detailers from established companies we have already worked with, all under Bedrock’s coordination and review.</p><a href="execution.html#partners" class="b-link">How our partner model works</a></article>
      <article class="b b-text"><h3>Clear communication</h3><p>Early RFIs, short and honest status updates, and clearly marked revisions.</p></article>
    </div>
  </div>
</section>

<section class="industries">
  <div class="wrap">
    <div class="ind-head">
      ${head({ eyebrow: 'Industries served', title: 'Steel for every kind of structure.', sub: 'From a single platform to a complete plant, the same model-first detailing applies.' })}
      <a href="about.html#sectors" class="link-arrow ind-more" data-fade>All sectors${arrow}</a>
    </div>
    <div class="ind-grid">
      ${sectors.map(([im, alt, name, line, tags], i) => `
      <article class="ind" tabindex="0" data-tilt data-pixel>
        <div class="ind-card">
          ${img(im, alt, 'ind-img')}
          <div class="ind-shade"></div>
          <div class="ind-copy">
            <span class="ind-n">0${i + 1}</span>
            <h3>${name}</h3>
            <p>${line}</p>
          </div>
          <div class="ind-detail" aria-hidden="true">
            <span class="ind-n">0${i + 1} · Typical packages</span>
            <h3>${name}</h3>
            <ul>${tags.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
          <div class="ind-pixels" aria-hidden="true"></div>
        </div>
        <ul class="ind-tags">${tags.map((t) => `<li>${t}</li>`).join('')}</ul>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="pf dark-band" id="projects">
  <div class="wrap pf-head">
    ${head({ eyebrow: 'Project portfolio', title: 'Structures we model and detail.', cls: 'center' })}
  </div>
  <div class="c3d" data-c3d tabindex="0" role="region" aria-roledescription="carousel" aria-label="Project portfolio. Use the arrow keys or swipe to browse.">
    <div class="c3d-stage">
      ${reel.map(([im, alt, t, m], i) => `
      <figure class="c3d-card" data-i="${i}" aria-label="${i + 1} of ${reel.length}">
        ${img(im, alt, 'c3d-img')}
        <figcaption><b>${t}</b><span>${m}</span></figcaption>
      </figure>`).join('')}
    </div>
  </div>
  <div class="wrap c3d-ui">
    <button type="button" class="c3d-btn" data-c3d-prev aria-label="Previous project"><svg viewBox="0 0 24 24" class="ico-arr" style="transform:scaleX(-1)"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    <p class="c3d-count" aria-live="polite"><b>01</b> / 0${reel.length}</p>
    <button type="button" class="c3d-btn" data-c3d-next aria-label="Next project">${arrow}</button>
  </div>
  <p class="wrap note center-note">Representative photography. Client project views will be published as they are cleared.</p>
</section>


${cta({ image: 'steel-roof', alt: 'Steel roof framing lit by low sun', title: 'Let’s build your next project together.', text: 'Send us your drawings, scope and deadline. We’ll come back with a clear plan and a quote.' })}
`
};
