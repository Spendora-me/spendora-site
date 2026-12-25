import Mark from './components/Mark.jsx'
import { CONTACT_EMAIL } from './config.js'

const UPDATED = '26 December 2026'
const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>

function Privacy() {
  return (
    <>
      <p className="sa-lead">This policy explains what personal data Spendora collects through spendora.me and your enquiries, why we use it, and the choices you have.</p>

      <h2>Who we are</h2>
      <p>Spendora is an ad-spend audit business run by its founders from India. We decide how the personal data described here is used. For any privacy question or request, email <Mail />.</p>

      <h2>What we collect and why</h2>
      <ul>
        <li><b>Enquiries.</b> Your name, brand, email address, phone number if you give it, currency, monthly ad spend range, the service you are interested in and your message. We use this to reply to you and discuss an audit. If you message us on WhatsApp or call, we also receive your number and what you tell us.</li>
        <li><b>Site statistics.</b> Cloudflare Web Analytics gives us totals such as page views, referring sites, countries, browsers and page speed. We use these to improve the site.</li>
        <li><b>Technical logs.</b> Our host, GitHub Pages, logs visitors' IP addresses for security purposes. We do not have access to those logs.</li>
      </ul>
      <p>The contact form does not send anything to us by itself. It opens your own email app with your answers filled in, and we receive them only if you send that email. The profit calculator runs in your browser, and the numbers you enter there are not sent to us.</p>

      <h2>Our legal basis</h2>
      <p>Where UK or EU data protection law applies, we handle enquiries because you asked us to take steps before a possible contract, or because we have a legitimate interest in answering business enquiries. We rely on our legitimate interest in running and improving a secure website for statistics and security. Giving us your details is optional, but we cannot reply without a way to contact you.</p>

      <h2>Data you share for an audit</h2>
      <p>If you become a client, you may share ad account data, order exports and product costs. The terms for handling that data are agreed with you in writing before you share it. This policy covers the website and enquiries.</p>

      <h2>Who receives it</h2>
      <p>We do not sell personal data or use it for advertising. These providers process it so the site and our email can work:</p>
      <ul>
        <li><b>Hostinger</b> hosts our email. <Ext href="https://www.hostinger.com/legal/privacy-policy">Privacy policy</Ext></li>
        <li><b>GitHub</b> hosts this website. <Ext href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">Privacy statement</Ext></li>
        <li><b>Cloudflare</b> provides site statistics. <Ext href="https://www.cloudflare.com/privacypolicy/">Privacy policy</Ext></li>
        <li><b>WhatsApp</b> carries your messages if you choose to contact us there. <Ext href="https://www.whatsapp.com/legal/privacy-policy">Privacy policy</Ext></li>
      </ul>
      <p>We may also disclose data where the law requires it. We read enquiries in India, and these providers may process data in other countries, including the United States, under their own transfer arrangements.</p>

      <h2>How long we keep it</h2>
      <p>We keep an enquiry for as long as we need it to reply, continue the conversation or keep records the law requires. You can ask us to delete it sooner.</p>

      <h2>Your rights</h2>
      <p>Depending on where you live, you may have the right to ask for a copy of your data, correct it, delete it, restrict or object to its use, or receive it in a portable format. Email <Mail /> to make a request. We may need to confirm your identity first.</p>
      <p>You can also complain to your data protection authority. In the UK that is the <Ext href="https://ico.org.uk/make-a-complaint/">Information Commissioner's Office</Ext>. We do not make automated decisions about you.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will post the new version here and update the date at the top. See also our <a href="/cookies/">cookie policy</a>.</p>
    </>
  )
}

function Cookies() {
  return (
    <>
      <p className="sa-lead">spendora.me does not set cookies, and it does not store anything in your browser to track you. That is why you do not see a cookie banner here.</p>

      <h2>Site statistics</h2>
      <p>We use Cloudflare Web Analytics to count visits and measure page speed. Cloudflare states that it does not use cookies or localStorage to collect these figures, and does not fingerprint visitors. <Ext href="https://www.cloudflare.com/web-analytics/">Read Cloudflare's explanation</Ext>.</p>

      <h2>Fonts</h2>
      <p>Our fonts are served from our own site, so showing them does not contact a font provider.</p>

      <h2>Links to other sites</h2>
      <p>If you follow a link to another website or service, that site may set its own cookies under its own policy.</p>

      <h2>Your controls</h2>
      <p>You can block or delete cookies in your browser settings. This site will keep working. You can also block the statistics script with a content blocker.</p>

      <h2>Changes</h2>
      <p>If we add anything that uses cookies, we will update this page first and ask for your consent where the law requires it. Questions? Email <Mail />. Our <a href="/privacy/">privacy policy</a> covers personal data.</p>
    </>
  )
}

function Terms() {
  return (
    <>
      <p className="sa-lead">These terms cover your use of spendora.me. By using the site, you agree to them. Paid and free audit work is covered by a separate written agreement.</p>

      <h2>What Spendora does</h2>
      <p>Spendora reviews existing Meta and Google campaign data alongside costs, returns and stock to find where ad spend may be leaking. We do not run or manage ads.</p>

      <h2>Services, prices and offers</h2>
      <p>The site describes our services in general terms. Sending an enquiry does not create a contract or commit you to buy. The scope, price, taxes, payment terms and timing are set in the written agreement we make with you. Prices and offers on the site, including free audits, may change or end before that agreement is made.</p>

      <h2>Sample figures and the calculator</h2>
      <p>The dashboard and sample audit use made-up brands and numbers to show the format of our work. They are not client results. The calculator does arithmetic on the numbers you enter. Neither is a promise of results, or financial, tax or legal advice. Check the figures before you make a business decision.</p>

      <h2>Using the site</h2>
      <p>Do not use the site unlawfully, try to disrupt it, attempt to gain unauthorised access to it, or use it to send harmful or misleading material.</p>

      <h2>Our content and other brands</h2>
      <p>The Spendora name, design and text on this site belong to Spendora or are used with permission. You may view, share links to and print pages for your own business use. Meta, Google and other names belong to their owners. Spendora is not affiliated with or endorsed by Meta or Google.</p>

      <h2>Availability and liability</h2>
      <p>We provide the site as it is and cannot promise it will always be available or free of errors. As far as the law allows, we are not liable for loss caused by relying on the general information on this site. Nothing in these terms limits liability that cannot be limited by law.</p>

      <h2>Governing law</h2>
      <p>These website terms are governed by the laws of India. This does not remove any protection that the law of your own country gives you and that cannot be waived.</p>

      <h2>Changes and contact</h2>
      <p>We may update these terms and will change the date at the top when we do. Questions? Email <Mail />. See also our <a href="/privacy/">privacy policy</a> and <a href="/cookies/">cookie policy</a>.</p>
    </>
  )
}

export const LEGAL_PAGES = {
  '/privacy': { title: 'Privacy policy', Body: Privacy },
  '/cookies': { title: 'Cookie policy', Body: Cookies },
  '/terms': { title: 'Terms and conditions', Body: Terms },
}

export default function LegalPage({ path }) {
  const { title, Body } = LEGAL_PAGES[path]
  return (
    <div className="sa">
      <div className="sa-bar"><a href="/" className="sa-back">← Back to spendora.me</a></div>
      <main className="sa-doc legal">
        <div className="sa-brand"><Mark size={30} /><span>spendora</span></div>
        <h1>{title}</h1>
        <p className="legal-date">Last updated: {UPDATED}</p>
        <Body />
        <nav className="legal-nav" aria-label="Policies">
          {Object.entries(LEGAL_PAGES).map(([p, x]) => <a key={p} href={p + '/'} aria-current={p === path ? 'page' : undefined}>{x.title}</a>)}
        </nav>
      </main>
    </div>
  )
}
