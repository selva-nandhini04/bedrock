import { img, head, pageHero, cta } from '../layout.mjs';

const steps = [
  ['blueprint', 'Structural drawings being reviewed', 'Project enquiry &amp; requirement analysis', 'We go through your design drawings, specification, codes and programme. Gaps and questions are listed straight away, so scope, deliverables and dates are agreed before modelling begins.'],
  ['engineer', 'Engineers planning a project', 'Resource &amp; team allocation', 'We split the project into packages such as main frames, roof steel, secondary steel and miscellaneous steel, and give each one to our in-house team or a partner team. One Bedrock coordinator stays responsible for all of them.'],
  ['office', 'Detailer working in Tekla', 'Tekla modelling &amp; detailing coordination', 'Every package is modelled in Tekla Structures to shared standards and merged into one coordinated model. Clashes, connection questions and design queries are dealt with as they come up.'],
  ['drawings', 'Drawings being checked', 'Drawing review &amp; quality checks', 'Bedrock reviews the model and every drawing before release, whoever produced them. Dimensions, connections, marks and quantities are all checked.'],
  ['frame-blue', 'Finished steel frame on site', 'Final deliverables &amp; project submission', 'We submit the model, drawings and reports as one complete, revision-controlled package, and stay on hand for queries from the shop and site.']
];

const projects = [
  ['frame-blue', 'Blue steel portal frames of an industrial building', 'peb', 'PEB industrial building', 'Tekla model · GA &amp; erection drawings', 'wide'],
  ['factory', 'Refinery structure with pipework', 'industrial', 'Process structure', 'Main &amp; misc. steel', 'tall'],
  ['hall', 'Long steel-roofed industrial hall', 'peb', 'Industrial hall roof', 'Roof steel · Shop drawings', ''],
  ['frame-crane', 'Multi-storey steel frame', 'commercial', 'Multi-storey frame', 'Erection &amp; assembly drawings', 'tall'],
  ['bridge', 'Steel truss bridge interior', 'infrastructure', 'Truss bridge', 'Assembly &amp; single-part drawings', ''],
  ['plant', 'Refinery steelwork', 'industrial', 'Plant steelwork', 'Platforms · Material take-off', 'wide'],
  ['tower', 'Steel truss tower', 'infrastructure', 'Truss tower', 'Main steel detailing', ''],
  ['beams', 'Steel roof beams', 'commercial', 'Long-span roof beams', 'Connection detailing', '']
];

export default {
  file: 'execution.html',
  title: 'Project Execution & Portfolio | In-house and Partner Delivery | Bedrock Engineering Services',
  description: 'How Bedrock Engineering Services delivers structural detailing projects: one accountable team, in-house and partner delivery, a five-step design process, quality control and a portfolio of project types.',
  keywords: 'steel detailing project execution, outsourced steel detailing, Tekla detailing partner, structural detailing quality control, steel detailing portfolio',
  body: `
${pageHero({ image: 'plant', alt: 'Refinery steel structures and pipework', eyebrow: 'Project execution', lines: ['One accountable team.', 'Two ways to deliver.'], text: 'Every project is run, coordinated and checked by Bedrock. Behind that, the work is delivered by our in-house team, by trusted partner teams, or by both.' })}

<section class="model">
  <div class="wrap">
    ${head({ eyebrow: 'Delivery model', title: 'You deal with Bedrock. Bedrock answers for the result.', sub: 'Steel work rarely arrives at a steady pace. One week it’s a single platform, the next a whole plant. Combining in-house and partner delivery lets us take on both without lowering the standard.', cls: 'center' })}
    <div class="schematic" data-flow>
      <div class="sn"><small>Input</small><b>Your project</b><span>Drawings, scope, codes, deadline</span></div>
      <i class="sl"></i>
      <div class="sn sn-brand"><small>Bedrock</small><b>Project desk</b><span>Requirement analysis &amp; allocation</span></div>
      <i class="sl sl-split"></i>
      <div class="sn-pair">
        <div class="sn"><small>Route A</small><b>In-house team</b><span>Core modelling &amp; connections</span></div>
        <div class="sn"><small>Route B</small><b>Partner teams</b><span>Capacity for volume &amp; fast-track</span></div>
      </div>
      <i class="sl sl-join"></i>
      <div class="sn sn-spark"><small>Bedrock</small><b>Review gate</b><span>Drawing review &amp; quality checks</span></div>
      <i class="sl"></i>
      <div class="sn"><small>Output</small><b>Your deliverables</b><span>Submitted by Bedrock</span></div>
    </div>
  </div>
</section>

<section class="routes-sec">
  <div class="wrap routes">
    <article class="route">
      ${img('office', 'In-house detailer at work', 'route-img reveal-img')}
      <p class="eyebrow">Route A</p>
      <h3>In-house delivery</h3>
      <p>Our own detailers handle requirement analysis, core Tekla modelling, connection detailing and coordination. This is the work that sets the standard for the whole project.</p>
    </article>
    <article class="route">
      ${img('pipes', 'Large industrial steel installation', 'route-img reveal-img')}
      <p class="eyebrow">Route B</p>
      <h3>Partner delivery</h3>
      <p>For large volumes or tight programmes, selected packages go to trusted partner teams who work to Bedrock’s Tekla standards and templates, under our coordination and review.</p>
    </article>
    <article class="route route-promise">
      <p class="eyebrow">Always</p>
      <h3>One point of responsibility</h3>
      <ul class="ticks">
        <li>One contact from enquiry to submission</li>
        <li>The same standards and templates on every package</li>
        <li>Every drawing reviewed by Bedrock</li>
        <li>Every submission issued by Bedrock</li>
      </ul>
    </article>
  </div>
</section>

<section class="partners" id="partners">
  <div class="wrap partners-grid">
    <div class="partners-lead">
      <p class="eyebrow">Our partner network</p>
      <p class="statement" data-words>We don’t hand work to whoever is available. When a project needs more hands, we bring in the best talent from experienced detailing companies we have already collaborated with, teams whose work we know and trust.</p>
    </div>
    <ol class="partners-list">
      <li data-fade><span>01</span><h3>Proven partners only</h3><p>Every partner company has delivered with us before. We know their people, their standards and how they work under deadline.</p></li>
      <li data-fade><span>02</span><h3>Matched to the job</h3><p>We choose the partner whose experience fits the package, whether that is PEB frames, plant steelwork or miscellaneous steel.</p></li>
      <li data-fade><span>03</span><h3>One standard, one contact</h3><p>Partner work follows Bedrock’s modelling standards, passes our review, and reaches you through your Bedrock coordinator.</p></li>
    </ol>
  </div>
</section>

<section class="tl-sec dark-band">
  <div class="wrap">
    ${head({ eyebrow: 'Design process', title: 'Five steps, the same on every project.', cls: 'center' })}
    <ol class="vtl" data-vtl>
      <span class="vtl-line" aria-hidden="true"><i></i></span>
      ${steps.map(([im, alt, t, d], i) => `
      <li class="vtl-item${i % 2 ? ' r' : ''}">
        <span class="vtl-dot" aria-hidden="true">${i + 1}</span>
        <div class="vtl-copy"><span class="eyebrow">Step ${i + 1}</span><h3>${t}</h3><p>${d}</p></div>
        ${img(im, alt, 'vtl-img reveal-img')}
      </li>`).join('')}
    </ol>
  </div>
</section>

<section class="control">
  <div class="wrap">
    ${head({ eyebrow: 'Quality control', title: 'How we keep a split project consistent.' })}
    <div class="ctrl-rows">
      <div class="ctrl"><span class="ctrl-n" data-decode>01</span><h3>Shared standards</h3><p>Every team works from the same Tekla environment, templates, numbering rules and drawing layouts, so the package reads as one.</p></div>
      <div class="ctrl"><span class="ctrl-n" data-decode>02</span><h3>Single coordination</h3><p>One Bedrock coordinator manages the model, the RFIs and the schedule, and merges every package into the master model.</p></div>
      <div class="ctrl"><span class="ctrl-n" data-decode>03</span><h3>One review gate</h3><p>Nothing is submitted until Bedrock has checked it. The same checklist applies to in-house and partner work.</p></div>
    </div>
  </div>
</section>

<section class="portfolio" id="projects">
  <div class="wrap">
    ${head({ eyebrow: 'Project portfolio', title: 'Completed and sample project types.', sub: 'A selection of the structures we model and detail. Photography is representative; client project views will be added as they are cleared for publication.' })}
    <div class="filters" role="group" aria-label="Filter projects">
      <button class="chip on" data-filter="all" aria-pressed="true">All</button>
      <button class="chip" data-filter="peb" aria-pressed="false">PEB</button>
      <button class="chip" data-filter="industrial" aria-pressed="false">Industrial</button>
      <button class="chip" data-filter="commercial" aria-pressed="false">Commercial</button>
      <button class="chip" data-filter="infrastructure" aria-pressed="false">Infrastructure</button>
    </div>
    <div class="masonry">
      ${projects.map(([im, alt, cat, t, m, size]) => `
      <figure class="mcard ${size}" data-cat="${cat}">
        <button class="mbtn" data-lightbox="img/${im}.jpg" data-caption="${t}" aria-label="View larger: ${t}">
          ${img(im, alt, 'm-img')}
        </button>
        <figcaption><b>${t}</b><span>${m}</span></figcaption>
      </figure>`).join('')}
    </div>
  </div>
  <dialog class="lightbox" id="lightbox" aria-label="Project image">
    <button class="art-close" aria-label="Close">×</button>
    <img alt="">
    <p></p>
  </dialog>
</section>

${cta({ image: 'bridge', alt: 'Inside a steel truss bridge', title: 'Large package, tight programme?', text: 'That is exactly what our delivery model is built for. Tell us the scope and the dates.' })}
`
};
