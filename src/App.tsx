import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

/* Golden Hour Editorial — portfolio v3 (Look A).
   Designer -> Animator (one moving moment) -> Reviewer.
   Every fact below is real: contacts confirmed by Sanjeeva,
   project links verified, 26 public repos checked 15 Dec 2026. */

const EMAIL = 'ssksanjeevakumar198@gmail.com';
const PHONE = '+91 9542080501';
const LINKEDIN = 'https://www.linkedin.com/in/ssksanjeevakumar';
const GITHUB = 'https://github.com/Sanjeevakumarnani';
const INSTAGRAM = 'https://www.instagram.com/ssksanjeevakumar/';

type Project = {
  name: string; desc: string; stack: string; status: 'LIVE' | 'OPEN SOURCE' | 'CONCEPT';
  year: string; live?: string; repo?: string; shot?: string; plate: string;
};
const projects: Project[] = [
  { name: 'SSK SiteShield', desc: 'Web vulnerability scanner — 120 website checks mapped to OWASP Top 10, with evidence and a concrete fix for every finding.', stack: 'React · TypeScript · Vercel', status: 'LIVE', year: '2026', live: 'https://ssk-siteshield.vercel.app', repo: 'https://github.com/Sanjeevakumarnani/ssk-siteshield-web-vulnerability-scanner', shot: '/images/projects/siteshield.jpg', plate: 'Forensic lab for websites' },
  { name: 'SSK ProofTrail', desc: 'Autonomous security testing console — hard authorization gate, planner/worker lab engine, and an evidence receipt with retest for every finding.', stack: 'Vanilla JS · DNS-over-HTTPS · Vercel', status: 'LIVE', year: '2026', live: 'https://ssk-prooftrail.vercel.app', repo: 'https://github.com/Sanjeevakumarnani/ssk-prooftrail', shot: '/images/projects/prooftrail.jpg', plate: 'Every finding keeps its receipt' },
  { name: 'SSK PayOnce', desc: 'Idempotent payment gateway — one request, one charge, no matter how many double-clicks, retries or timeouts.', stack: 'React · Node · Idempotency keys', status: 'LIVE', year: '2026', live: 'https://ssk-payonce.vercel.app', repo: 'https://github.com/Sanjeevakumarnani/ssk-payonce-idempotent-gateway', shot: '/images/projects/payonce.jpg', plate: 'The Ledger Edition' },
  { name: 'SSK BusLive', desc: 'Live Telangana bus map — thousands of TGSRTC buses moving in real time, route and stop search, journey planner, saved places and Telugu UI.', stack: 'Vanilla JS · GTFS-RT · Leaflet · PWA', status: 'LIVE', year: '2026', live: 'https://ssk-buslive.vercel.app', repo: 'https://github.com/Sanjeevakumarnani/ssk-buslive', shot: '/images/projects/buslive.jpg', plate: 'బస్సు ఏడ ఉంది? — where is the bus?' },
  { name: 'OmniRep', desc: 'Omnichain reputation passport — activity from multiple testnet wallets becomes one transparent, portable on-chain identity.', stack: 'React · TypeScript · Ethereum Sepolia · Base Sepolia', status: 'LIVE', year: '2026', live: 'https://omni-rep-ps-64-innoblock.vercel.app/', repo: 'https://github.com/Sanjeevakumarnani/OmniRep-PS64-INNOBLOCK', shot: '/images/projects/omnirep.jpg', plate: 'Your history should travel' },
  { name: 'SocioSports', desc: 'Academies & Institutions prototype for India’s sports ecosystem — discovery, onboarding and admin flows, demo-ready end to end.', stack: 'React · TypeScript · Tailwind CSS · GSAP', status: 'LIVE', year: '2026', live: 'https://sociosports-academies-institutions.vercel.app', repo: 'https://github.com/Sanjeevakumarnani/sociosports-academies-institutions-prototype', shot: '/images/projects/sociosports.jpg', plate: 'India’s emerging sports ecosystem' },
  { name: 'CrisisOps', desc: 'Disaster-response memory engine connecting people, needs, resources and responders — with live public signals.', stack: 'Python · FastAPI · SQLite · Hindsight', status: 'OPEN SOURCE', year: '2026', repo: 'https://github.com/Sanjeevakumarnani/CrisisOps', plate: 'Memory for the next decision' },
  { name: 'EngramOps', desc: 'Engineering memory layer — incidents, root causes and lessons recalled when the next change is proposed.', stack: 'Python · FastAPI · SQLite · Docker', status: 'OPEN SOURCE', year: '2026', repo: 'https://github.com/Sanjeevakumarnani/EngramOps', plate: 'Failure, remembered usefully' },
  { name: 'PulseGuard', desc: 'Explainable hospital-supply shortage early-warning system, built for the IBM Z Datathon 2026.', stack: 'Python · Data systems · IBM Z', status: 'OPEN SOURCE', year: '2026', repo: 'https://github.com/Sanjeevakumarnani/PulseGuard-Z-Datathon-2026', plate: 'Signals before shortages' },
  { name: 'CampusWave', desc: 'Campus radio and student platform — Flask and MySQL backend with a native Android client.', stack: 'Flask · MySQL · Kotlin · Jetpack Compose', status: 'OPEN SOURCE', year: '2026', repo: 'https://github.com/Sanjeevakumarnani/campus-wave-backend-prod', plate: 'The campus, on air' },
  { name: 'LinkShield', desc: 'Anti-phishing safety concept — Top 10 from more than 4,000 ideas at HiDeathon 2025.', stack: 'React Native · Capacitor · Supabase · FastAPI', status: 'CONCEPT', year: '2025', plate: 'Safer links for everyone' },
  { name: 'MediKiosk+', desc: 'Patient-held clinical intake kiosk — tokens, estimated wait, doctor console and OPD queue in one calm workflow.', stack: 'React · PostgreSQL · Prisma · Groq API', status: 'CONCEPT', year: '2026', plate: 'A calmer OPD queue' },
];

const capabilities: [string, string][] = [
  ['Backend & Web', 'Python · Flask · FastAPI · React · TypeScript · REST APIs'],
  ['Mobile', 'Kotlin · Jetpack Compose · Android · React Native'],
  ['Cloud & Tooling', 'AWS EC2 · AWS RDS · Firebase · Git · Docker · Render · Vercel'],
  ['Security & Web3', 'Phishing detection · Wallet signatures · EIP-712 · Solidity'],
  ['AI & Product Systems', 'AI API integration · Hindsight memory · Explainable scoring · System architecture'],
];

const timeline: [string, string, string, string][] = [
  ['2026', 'B.Tech · Computer Science & Engineering', 'Geethanjali College of Engineering and Technology · Hyderabad', 'Joined through TG ECET lateral entry. Shipping SSK SiteShield, SSK PayOnce and the SocioSports prototype alongside coursework.'],
  ['2025', 'LinkShield · HiDeathon 2025', 'AntiPhishers Crew', 'Top 10 from more than 4,000 ideas — an anti-phishing concept for safer everyday browsing.'],
  ['2025', 'SocioSports intern · ViranAI Solutions', 'Dec 2025 — Jun 2026', 'Building the Academies & Institutions platform: typed components, role-aware flows, demo-ready prototype.'],
  ['2023', 'Diploma · Computer Science & Engineering', 'Brilliant Group of Technical Institutes · Hyderabad', 'Programming, databases, networking and software development.'],
  ['2022', 'EDP · Varun Motors', 'Jan 2022 — Jul 2023', 'Electronic data processing in a working dealership — where systems met real operations.'],
  ['2021', 'COPA · Computer Operator & Programming Assistant', 'Industrial Training Institute · Kalwakurthy', 'Foundations in computer operations and programming.'],
];

type Photo = { src: string; caption: string; year: string; alt: string };
const moments: Photo[] = [
  { src: '/images/gallery/hero-smile.jpg', caption: 'Golden-hour smile', year: '2024', alt: 'Sanjeeva smiling at sunset in a striped shirt' },
  { src: '/images/gallery/geethanjali-crop.jpg', caption: 'Geethanjali College — CSE', year: '2026', alt: 'Sanjeeva standing at Geethanjali College, CSE banner behind him' },
  { src: '/images/gallery/scooter-sunset.jpg', caption: 'Sunset ride', year: '2024', alt: 'Sanjeeva on his scooter at a pink sunset' },
  { src: '/images/gallery/bw-thinking.jpg', caption: 'Thinking it over', year: '2024', alt: 'Black-and-white photo of Sanjeeva leaning on a wall, thinking' },
  { src: '/images/gallery/denim-jacket.jpg', caption: 'Denim days', year: '2023', alt: 'Sanjeeva in a denim jacket under a cloudy sky' },
  { src: '/images/gallery/field-black.jpg', caption: 'Field notes', year: '2024', alt: 'Sanjeeva in black standing in a field with hills behind him' },
  { src: '/images/gallery/black-sitting.jpg', caption: 'Campus, in black', year: '2024', alt: 'Sanjeeva in a black outfit sitting on a campus wall' },
  { src: '/images/gallery/arms-crossed.jpg', caption: 'Ready for the next build', year: '2024', alt: 'Sanjeeva arms crossed in a dark patterned shirt' },
  { src: '/images/gallery/silence-strength.jpg', caption: 'In the silence, find strength', year: '2023', alt: 'Black-and-white portrait: in the silence, find strength; in the calm, find peace' },
  { src: '/images/gallery/back-view-hills.jpg', caption: 'Looking ahead', year: '2024', alt: 'Sanjeeva from behind looking out over green hills' },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

function CheckDraw() {
  return (
    <svg className="check-draw" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path d="M4 12.5 L9.5 18 L20 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function App() {
  const [clock, setClock] = useState('');
  const [active, setActive] = useState(0);
  const [previewReady, setPreviewReady] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState('');
  const [toast, setToast] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [shake, setShake] = useState(0);
  const [clearing, setClearing] = useState('');
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number>(0);
  useReveal();

  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata',
    }).format(new Date()).toLowerCase());
    tick();
    const t = window.setInterval(tick, 20000);
    return () => window.clearInterval(t);
  }, []);

  /* The one moving moment: preview crossfade + gentle scale,
     driven by hover on desktop and ScrollTrigger as rows pass. */
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.fromTo('.hero-line span', { yPercent: 110 }, { yPercent: 0, duration: 1.05, stagger: 0.12, ease: 'power3.out', delay: 0.15 });
        gsap.fromTo('.hero-plate', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: 0.45 });
      }
      document.querySelectorAll<HTMLElement>('.work-row').forEach((row) => {
        ScrollTrigger.create({
          trigger: row, start: 'top 55%', end: 'bottom 45%',
          onToggle: (self) => { if (self.isActive) setActive(Number(row.dataset.index)); },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (previewRef.current) {
      gsap.fromTo(previewRef.current, { opacity: 0.35, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' });
    }
  }, [active]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  };

  const copy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      showToast(key === 'email' ? 'Email copied' : 'Phone number copied');
      window.setTimeout(() => setCopied(''), 2200);
    } catch {
      showToast('Copy failed — long-press to copy');
    }
  };

  const clearField = (id: string) => {
    const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null;
    if (!el || !el.value) return;
    setClearing(id);
    window.setTimeout(() => { el.value = ''; setClearing(''); el.focus(); }, 240);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError(true);
      setShake((s) => s + 1);
      document.getElementById('f-email')?.focus();
      return;
    }
    setEmailError(false);
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || 'a visitor'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    showToast('Opening your mail app');
  };

  const p = projects[active];

  return (
    <main>
      {/* ---------- Top bar ---------- */}
      <header className="topbar">
        <a className="wordmark" href="#top">Sanjeeva Kumar</a>
        <nav className="topnav" aria-label="Index">
          <a href="#work">Work</a><a href="#about">About</a><a href="#story">Story</a><a href="#moments">Moments</a><a href="#contact">Contact</a>
        </nav>
        <p className="topclock">Hyderabad · {clock || '—'} IST</p>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow light">B.Tech CSE · Geethanjali College · Hyderabad</p>
          <h1>
            <span className="hero-line"><span>Suguru</span></span>
            <span className="hero-line"><span>Sanjeeva <em>Kumar</em></span></span>
          </h1>
          <p className="positioning">AI-assisted product builder — I ship web, mobile and AI tools end to end, from first sketch to live site.</p>
          <p className="hero-links">
            <a href="#work">Selected work <span className="arrow">↓</span></a>
            <a href={`mailto:${EMAIL}`}>Email me <span className="arrow">→</span></a>
          </p>
        </div>
        <figure className="hero-plate">
          <img src="/images/gallery/hero-plate.jpg" width={810} height={1080} alt="Sanjeeva Kumar smiling at golden hour" />
          <figcaption>Sanjeeva Kumar, 2024</figcaption>
        </figure>
      </section>

      {/* ---------- Proof strip ---------- */}
      <section className="proof" aria-label="Proof">
        <p><strong>Top 10</strong> of 4,000+ ideas · HiDeathon 2025</p>
        <p><strong>26</strong> public repositories</p>
        <p>SocioSports intern · <strong>ViranAI</strong></p>
        <p><strong>SiteShield</strong> live</p>
      </section>

      {/* ---------- Selected Work ---------- */}
      <section className="section work" id="work">
        <div className="section-head reveal">
          <p className="eyebrow">01 · Selected Work</p>
          <h2>Work, <em>shipped.</em></h2>
        </div>
        <div className="work-grid">
          <ol className="work-list">
            {projects.map((proj, i) => (
              <li key={proj.name} className={`work-row${i === active ? ' active' : ''}`} data-index={i}
                onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                {proj.shot && (
                  <img className="work-inline-shot" src={proj.shot} alt={`${proj.name} interface`} loading="lazy" />
                )}
                {!proj.shot && <div className="work-inline-plate" aria-hidden="true"><span>{proj.plate}</span></div>}
                <div className="work-row-main">
                  <span className="work-index">{String(i + 1).padStart(2, '0')}</span>
                  <div className="work-text">
                    <h3>{proj.name}</h3>
                    <p>{proj.desc}</p>
                    <p className="work-meta">{proj.stack} · {proj.year}</p>
                  </div>
                  <span className={`status status-${proj.status.replace(' ', '-').toLowerCase()}`}>{proj.status}</span>
                  <span className="work-links">
                    {proj.live && <a href={proj.live} target="_blank" rel="noreferrer">Live <span className="arrow">↗</span></a>}
                    {proj.repo && <a href={proj.repo} target="_blank" rel="noreferrer">Code <span className="arrow">↗</span></a>}
                  </span>
                </div>
              </li>
            ))}
          </ol>
          <aside className="work-preview" aria-live="polite">
            <div className="preview-frame" ref={previewRef}>
              {p.shot ? (
                <>
                  {!previewReady[active] && <div className="skeleton" aria-hidden="true" />}
                  <img key={p.shot} src={p.shot} alt={`${p.name} interface`}
                    className={previewReady[active] ? 'ready' : ''}
                    onLoad={() => setPreviewReady((s) => ({ ...s, [active]: true }))} />
                </>
              ) : (
                <div className="preview-plate"><span className="plate-index">{String(active + 1).padStart(2, '0')}</span><p>{p.plate}</p><small>{p.name} · {p.status.toLowerCase()}</small></div>
              )}
            </div>
            <p className="preview-caption">{String(active + 1).padStart(2, '0')} — {p.name} · {p.year}</p>
          </aside>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section className="section about" id="about">
        <div className="section-head reveal">
          <p className="eyebrow">02 · About</p>
          <h2>Curiosity, <em>made practical.</em></h2>
        </div>
        <div className="about-grid">
          <div className="about-copy reveal">
            <p className="dropcap">I am a Computer Science Engineering student at Geethanjali College of Engineering and Technology, continuing after a Diploma in Computer Science Engineering. I work across backend and web development, mobile applications, AI-enabled workflows, cloud infrastructure and cybersecurity — and I like understanding how the whole system works, not only the screen people see.</p>
            <p>Recent work includes SSK SiteShield, a live web vulnerability scanner; SSK PayOnce, an idempotent payment gateway; and OmniRep, a portable on-chain reputation passport. That work has been recognised too — a Top 10 finish among 4,000+ ideas at HiDeathon 2025.</p>
            <p>Alongside building, I interned with SocioSports at ViranAI Solutions and earlier worked in EDP at Varun Motors. Outside code, I compete in hackathons and keep shipping side projects to learn faster.</p>
            <blockquote>“In the silence, find strength; in the calm, find peace.”</blockquote>
          </div>
          <div className="about-plates reveal">
            <figure>
              <img src="/images/gallery/geethanjali-crop.jpg" width={560} height={840} loading="lazy" alt="Sanjeeva at Geethanjali College, CSE banner behind him" />
              <figcaption>Geethanjali College · CSE · 2026</figcaption>
            </figure>
            <figure>
              <img src="/images/gallery/denim-jacket.jpg" width={1200} height={1600} loading="lazy" alt="Sanjeeva in a denim jacket under a cloudy sky" />
              <figcaption>Denim days · 2023</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------- Capabilities ---------- */}
      <section className="section capabilities">
        <div className="section-head reveal">
          <p className="eyebrow">03 · Capabilities</p>
          <h2>What I <em>build with.</em></h2>
        </div>
        <table className="cap-table reveal">
          <tbody>
            {capabilities.map(([name, items]) => (
              <tr key={name}><th scope="row">{name}</th><td>{items}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ---------- Story ---------- */}
      <section className="section story" id="story">
        <div className="section-head reveal">
          <p className="eyebrow">04 · Story</p>
          <h2>2021, <em>year after year.</em></h2>
        </div>
        <ol className="timeline">
          {timeline.map(([year, title, org, note]) => (
            <li key={title} className="reveal">
              <span className="tl-year">{year}</span>
              <div><h3>{title}</h3><p className="tl-org">{org}</p><p>{note}</p></div>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Moments ---------- */}
      <section className="section moments" id="moments">
        <div className="section-head reveal">
          <p className="eyebrow">05 · Moments</p>
          <h2>The person <em>behind the work.</em></h2>
        </div>
        <div className="masonry">
          {moments.map((m) => (
            <figure key={m.src} className="reveal">
              <img src={m.src} alt={m.alt} loading="lazy" />
              <figcaption>{m.caption} · {m.year}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <footer className="contact" id="contact">
        <p className="eyebrow light">06 · Contact</p>
        <h2>Got a project?<br /><em>Let’s build it.</em></h2>
        <div className="contact-rows">
          <div className="contact-row">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button type="button" className="copy-btn" onClick={() => copy(EMAIL, 'email')} aria-live="polite">
              {copied === 'email' ? <><CheckDraw /> Copied</> : 'Copy'}
            </button>
          </div>
          <div className="contact-row">
            <a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a>
            <button type="button" className="copy-btn" onClick={() => copy(PHONE, 'phone')} aria-live="polite">
              {copied === 'phone' ? <><CheckDraw /> Copied</> : 'Copy'}
            </button>
          </div>
          <div className="contact-row"><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <span className="arrow">↗</span></a></div>
          <div className="contact-row"><a href={GITHUB} target="_blank" rel="noreferrer">GitHub <span className="arrow">↗</span></a></div>
          <div className="contact-row"><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram <span className="arrow">↗</span></a></div>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          <label>Your name
            <span className="field">
              <input id="f-name" name="name" type="text" autoComplete="name" className={clearing === 'f-name' ? 'clearing' : ''} />
              <button type="button" className="clear-btn" aria-label="Clear name" onClick={() => clearField('f-name')}>×</button>
            </span>
          </label>
          <label>Your email
            <span className="field">
              <input key={shake} id="f-email" name="email" type="email" autoComplete="email"
                className={`${emailError ? 'error shake' : ''} ${clearing === 'f-email' ? 'clearing' : ''}`}
                aria-invalid={emailError} onChange={() => setEmailError(false)} />
              <button type="button" className="clear-btn" aria-label="Clear email" onClick={() => clearField('f-email')}>×</button>
            </span>
            {emailError && <small className="field-error">That email doesn’t look complete.</small>}
          </label>
          <label className="wide">What are we building?
            <span className="field">
              <textarea id="f-msg" name="message" rows={4} className={clearing === 'f-msg' ? 'clearing' : ''} />
              <button type="button" className="clear-btn" aria-label="Clear message" onClick={() => clearField('f-msg')}>×</button>
            </span>
          </label>
          <label className="consent wide">
            <button type="button" role="checkbox" aria-checked={consent} className={`checkbox${consent ? ' on' : ''}`} onClick={() => setConsent((c) => !c)}>
              {consent && <CheckDraw />}
            </button>
            <span>It’s fine to reply to my email about this enquiry.</span>
          </label>
          <button type="submit" className="send-btn">{sent ? <><CheckDraw /> Mail app opened</> : <>Send enquiry <span className="arrow">→</span></>}</button>
        </form>

        <div className="hills" aria-hidden="true" />
        <p className="colophon">© 2026 Suguru Sanjeeva Kumar · Hyderabad, India · Built end to end, like everything above.</p>
      </footer>

      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </main>
  );
}
