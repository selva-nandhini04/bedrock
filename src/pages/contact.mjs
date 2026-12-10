import { SITE, img, head, pageHero, cta, faq, arrow } from '../layout.mjs';

const send = [
  ['Design drawings', 'Structural general arrangement drawings, sections and connection design, as PDF or DWG.'],
  ['Specification &amp; codes', 'The project specification and the design codes the steel should be detailed to.'],
  ['Scope of work', 'Which services you need, from the full model to drawings or reports only.'],
  ['Programme', 'Your required dates, plus any phases or priority areas.'],
  ['Shop standards', 'Sample drawings or templates, if you want us to match your house style.'],
  ['Existing models', 'Any Tekla or IFC models already prepared for the project.']
];

export default {
  file: 'contact.html',
  title: 'Project Enquiry | Contact Bedrock Engineering Services',
  description: 'Send a project enquiry to Bedrock Engineering Services for structural design support, Tekla modelling or structural steel detailing. Share your drawings, scope and deadline for a quote.',
  keywords: 'structural detailing enquiry, steel detailing quote, contact structural engineers, Tekla detailing enquiry',
  body: `
${pageHero({ image: 'cranes', alt: 'Tower cranes over a construction site', eyebrow: 'Project enquiry', lines: ['Let’s talk about', 'your project.'], text: 'Business enquiries, quotes and partnership requests. Send us what you have and we’ll take it from there.', small: true })}

<section class="contact-sec">
  <div class="wrap contact-grid">
    <form class="form" id="form" novalidate data-endpoint="/api/enquiry">
      <h2>Send an enquiry</h2>
      <div class="frow">
        <div class="field"><input id="f-name" name="name" required placeholder=" " autocomplete="name"><label for="f-name">Your name</label></div>
        <div class="field"><input id="f-company" name="company" placeholder=" " autocomplete="organization"><label for="f-company">Company</label></div>
      </div>
      <div class="frow">
        <div class="field"><input id="f-email" name="email" type="email" required placeholder=" " autocomplete="email"><label for="f-email">Email</label></div>
        <div class="field"><input id="f-phone" name="phone" type="tel" placeholder=" " autocomplete="tel"><label for="f-phone">Phone</label></div>
      </div>
      <fieldset class="chips-set">
        <legend>What do you need?</legend>
        ${['3D Tekla model', 'Steel detailing', 'Shop drawings', 'GA &amp; erection', 'Assembly &amp; parts', 'Material take-off'].map((s, i) => `<label><input type="checkbox" name="need" value="${s.replace('&amp;', '&')}"${i ? '' : ' checked'}><span>${s}</span></label>`).join('')}
      </fieldset>
      <div class="field"><textarea id="f-msg" name="message" rows="5" placeholder=" "></textarea><label for="f-msg">Structure, tonnage, code and deadline</label></div>
      <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="btn btn-brand" type="submit">Send enquiry${arrow}</button>
      <p class="form-status" id="formStatus" role="status"></p>
    </form>
    <aside class="details">
      ${img('engineer', 'Engineers discussing a project', 'details-img')}
      <dl>
        <div><dt>Email</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div>
        <div><dt>Phone</dt><dd><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></dd></div>
        <div><dt>Office</dt><dd>${SITE.addressHtml}</dd></div>
      </dl>
    </aside>
  </div>
</section>

<section class="send dark-band">
  <div class="wrap send-grid">
    ${head({ eyebrow: 'Before you send', title: 'What helps us quote quickly.', sub: 'You don’t need all of it to get started, but the more we have, the more accurate the quote.' })}
    <ol class="send-list">
      ${send.map(([t, d], i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

<section class="next">
  <div class="wrap">
    ${head({ eyebrow: 'What happens next', title: 'From enquiry to a clear plan.', cls: 'center' })}
    <ol class="next3" data-flow>
      <li><span>1</span><h3>We review</h3><p>We go through your drawings and scope, and come back with any questions.</p></li>
      <li><span>2</span><h3>We propose</h3><p>You receive the deliverables, the timeline and a clear price.</p></li>
      <li><span>3</span><h3>We start</h3><p>Once you approve, your coordinator sets up the project and modelling begins.</p></li>
    </ol>
  </div>
</section>

<section class="faq-sec">
  <div class="wrap faq-wrap">
    ${head({ eyebrow: 'FAQs', title: 'Common enquiries.' })}
    ${faq([
      ['Do you take on small projects?', 'Yes. We handle everything from a single staircase or platform to complete industrial buildings.'],
      ['Do you do all the work in-house?', 'Bedrock runs every project and does the core modelling in-house. For large volumes or fast programmes, some packages go to trusted partner teams working to our standards. Everything is reviewed and submitted by Bedrock.'],
      ['Which file formats can you receive?', 'PDF and DWG drawings are fine, as are existing Tekla or IFC models.'],
      ['Can we share confidential drawings?', 'Tell us about any confidentiality requirements when you first get in touch, and we’ll agree how files are handled before you send them.']
    ])}
  </div>
</section>

${cta({ image: 'frame-blue', alt: 'Steel frame of an industrial building', title: 'Let’s build your next project together.', text: 'Bedrock Engineering Services: structural design, Tekla modelling and steel detailing.', button: 'Email us', href: `mailto:${SITE.email}` })}
`
};
