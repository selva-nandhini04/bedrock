import { img, head, pageHero, cta, faq } from '../layout.mjs';

const S = [
  { id: 'tekla-modelling', im: 'office', alt: 'Detailer building a steel model in Tekla Structures', t: '3D Tekla modelling',
    p: ['A good Tekla model is the single source of truth for a steel job. Geometry, profiles, connections and parts all live in one place, so the drawings and reports taken from it agree with each other.',
        'We build models from your structural design drawings and specification, set them up on your grids and levels, and keep them current as revisions arrive. Finished models can be shared for coordination with other trades.'],
    get: ['Complete Tekla Structures model', 'Members, connections, bolts and welds', 'Model checks and clash resolution', 'Coordination model exports'] },
  { id: 'steel-detailing', im: 'beams-blue', alt: 'Bolted steel column-to-beam connection', t: 'Structural steel detailing',
    p: ['Detailing turns a structural design into something a fabricator can build. We detail main steel such as columns, beams, rafters, trusses and bracing, along with miscellaneous steel like stairs, handrails, ladders and platforms.',
        'Connections are detailed with fabrication and erection in mind: sensible bolt groups, workable welds and enough clearance to get a spanner on every bolt.'],
    get: ['Main steel detailing', 'Miscellaneous steel detailing', 'Bolted and welded connections', 'RFIs raised and tracked'] },
  { id: 'shop-drawings', im: 'welding', alt: 'Welder fabricating a steel plate', t: 'Fabrication shop drawings',
    p: ['Shop drawings are where accuracy counts most. Each sheet carries the dimensions, holes, cuts, welds and marks the shop needs, laid out so it can be read quickly on the shop floor.',
        'Wherever possible we follow your shop’s own drawing standards, so your team isn’t adjusting to a new format on every job.'],
    get: ['Fabrication-ready shop drawings', 'Cutting, drilling and welding information', 'Consistent marks and title blocks', 'Revision-controlled issues'] },
  { id: 'ga-erection', im: 'frame-crane', alt: 'Steel frame being erected beside a tower crane', t: 'GA &amp; erection drawings',
    p: ['General arrangement drawings show the whole structure in plans, elevations and sections. Erection drawings show the site crew exactly where each piece goes and in what order.',
        'Clear piece marks, grid references and setting-out information cut down questions on site and help the erection crew keep to programme.'],
    get: ['General arrangement plans and elevations', 'Erection drawings with piece marks', 'Anchor bolt and setting-out plans', 'Sections and key details'] },
  { id: 'assembly-parts', im: 'grinding', alt: 'Fabricator finishing a steel part', t: 'Assembly &amp; single-part drawings',
    p: ['Assembly drawings show each shipping piece with its parts, welds and marks. Single-part drawings go further, detailing every plate, cleat and member on its own sheet.',
        'Together they give the shop everything it needs to cut, fit and weld with confidence, and they make inspecting finished pieces far simpler.'],
    get: ['Assembly drawings for every shipping piece', 'Single-part drawings for plates and members', 'Weld and bolt information', 'Part marks matched to the model'] },
  { id: 'material-take-off', im: 'drawings', alt: 'Drawings being checked against a list', t: 'Material take-off reports',
    p: ['Because our reports are generated from the model, the quantities match the drawings. Material take-off reports support procurement, costing and progress tracking from day one.',
        'Reports can be grouped by assembly, phase or profile to suit how your team buys and schedules steel.'],
    get: ['Bills of material by assembly or phase', 'Profile, plate and bolt lists', 'Weights and quantities for costing', 'Reports in the format your team uses'] }
];

const register = [
  ['D-01', '3D Tekla model', 'Geometry, connections and parts for the whole structure', 'Coordination'],
  ['D-02', 'GA drawings', 'Plans, elevations and sections of the full structure', 'Approval'],
  ['D-03', 'Anchor bolt plans', 'Setting-out for foundations and embeds', 'Site'],
  ['D-04', 'Erection drawings', 'Piece marks, locations and erection sequence', 'Site'],
  ['D-05', 'Assembly drawings', 'Each shipping piece with parts, welds and marks', 'Fabrication'],
  ['D-06', 'Single-part drawings', 'Plates, cleats and members, one part per sheet', 'Fabrication'],
  ['D-07', 'Material take-off', 'Profiles, plates, bolts, weights and quantities', 'Procurement']
];

export default {
  file: 'services.html',
  title: 'Structural Engineering Services | Tekla Modelling, Steel Detailing & Shop Drawings | Bedrock',
  description: 'Bedrock Engineering Services offers 3D Tekla modelling, structural steel detailing, fabrication shop drawings, GA and erection drawings, assembly and single-part drawings and material take-off reports.',
  keywords: 'structural engineering services, Tekla modelling services, structural steel detailing services, fabrication shop drawings, GA drawings, erection drawings, assembly drawings, single part drawings, material take-off reports',
  body: `
${pageHero({ image: 'welder', alt: 'Welder at work with sparks flying', eyebrow: 'Structural engineering services', lines: ['Tekla modelling, detailing', 'and fabrication drawings.'], text: 'Six services that take a steel package from structural design to drawings your shop and site crew can build from.' })}

<section class="spy-sec">
  <div class="wrap spy">
    <nav class="spy-nav" aria-label="Services on this page">
      <p class="eyebrow">Services</p>
      ${S.map((s, i) => `<a href="#${s.id}"${i ? '' : ' class="on"'}><span>0${i + 1}</span>${s.t}</a>`).join('')}
    </nav>
    <div class="spy-body">
      ${S.map((s, i) => `
      <article class="svc" id="${s.id}">
        ${img(s.im, s.alt, 'svc-img reveal-img')}
        <p class="eyebrow">Service 0${i + 1}</p>
        <h2 data-rise>${s.t}</h2>
        <div class="svc-cols">
          <div>${s.p.map((p) => `<p data-fade>${p}</p>`).join('')}</div>
          <div class="get" data-fade>
            <h3>What you receive</h3>
            <ul class="ticks">${s.get.map((g) => `<li>${g}</li>`).join('')}</ul>
          </div>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="register dark-band">
  <div class="wrap">
    ${head({ eyebrow: 'Deliverables', title: 'The drawing register.', sub: 'What a typical full Bedrock package includes. Every item comes from the same model.' })}
    <table class="reg">
      <thead><tr><th scope="col">No.</th><th scope="col">Deliverable</th><th scope="col">Contents</th><th scope="col">Used for</th></tr></thead>
      <tbody>${register.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody>
    </table>
  </div>
</section>

<section class="loupe-sec">
  <div class="wrap loupe-grid">
    <div class="loupe-copy">
      ${head({ eyebrow: 'Attention to detail', title: 'The detail is where steel succeeds or fails.', sub: 'A missing dimension or a misplaced hole costs minutes on screen and days on site. We check each one before release. Move over the drawing to take a closer look.' })}
    </div>
    <div class="loupe" data-loupe>
      ${img('blueprint', 'Stack of structural and architectural drawings', 'loupe-img')}
      <span class="loupe-lens" aria-hidden="true"></span>
    </div>
  </div>
</section>

<section class="faq-sec">
  <div class="wrap faq-wrap">
    ${head({ eyebrow: 'FAQs', title: 'Good to know before you start.' })}
    ${faq([
      ['Which software do you work in?', 'All modelling, detailing, drawings and reports are produced in Tekla Structures.'],
      ['Can you work to our drawing standards?', 'Yes. Send us a sample drawing set or your templates and we’ll set up the drawings to match.'],
      ['Do you detail miscellaneous steel?', 'Yes. Stairs, handrails, ladders, platforms and other secondary steel are part of our structural steel detailing service.'],
      ['Can we order only the material take-off?', 'Yes, if there is a model or enough design information to build one. Tell us what you have and we’ll advise.'],
      ['How are revisions handled?', 'Changes are made in the model, clouded on the drawings and logged, so everyone can see what changed and why.']
    ])}
  </div>
</section>

${cta({ image: 'beams', alt: 'Intersecting steel beams', title: 'Need drawings your shop can build from?', text: 'Share your design drawings and scope. We’ll confirm the deliverables, timeline and price.', button: 'Request a quote' })}
`
};
