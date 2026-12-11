import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Award, BrainCircuit, Check, ChevronRight,
  Cloud, Code2, Copy, ExternalLink, FileDown, Fingerprint, Github, Instagram,
  Linkedin, Mail, Menu, Moon, Phone, Play, RadioTower, ShieldCheck, Smartphone, Sun,
  Users, Workflow, X, type LucideIcon,
} from 'lucide-react';
import './App.css';
import { ResumeHiddenContainer } from './components/ResumeDownload';
import { useResumeDownload } from './hooks/useResumeDownload';

/* ------------------------------------------------------------------ */
/* DATA — every fact below is from the repo itself or verified on      */
/* GitHub (api.github.com, 11 Dec 2026). Nothing is invented.          */
/* ------------------------------------------------------------------ */

const GITHUB = 'https://github.com/Sanjeevakumarnani';
const LINKEDIN = 'https://www.linkedin.com/in/ssksanjeevakumar'; // confirmed by Sanjeeva, 11 Dec 2026 — replaces the old sanjeevakumarnani URL
const INSTAGRAM = 'https://www.instagram.com/ssksanjeevakumar/'; // confirmed by Sanjeeva, 11 Dec 2026
const EMAIL = 'ssksanjeevakumar198@gmail.com'; // confirmed by Sanjeeva, 11 Dec 2026
const PHONE = '+91 9542080501'; // confirmed by Sanjeeva, 11 Dec 2026 ("same phone add that")

const roles = ['Web Developer', 'App Developer', 'AI Product Builder', 'UI/UX Designer', 'Problem Solver'];

type Service = { id: string; name: string; tag: string; color: string; desc: string; blurb: string };
const services: Service[] = [
  { id: 'web', name: 'Web Development', tag: 'END TO END, FROM SKETCH TO LIVE SITE', color: 'navy', desc: 'Websites, dashboards and interactive tools — from interface architecture and responsive front-end to API integration, deployment and launch.', blurb: 'Full-stack web platforms and interactive tools, built end to end.' },
  { id: 'app', name: 'App Development', tag: 'FROM THE FIRST IDEA TO THE APP STORE', color: 'plum', desc: 'Mobile experiences and connected applications built around clear user workflows, reliable data and practical engineering.', blurb: 'Mobile applications and connected experiences.' },
  { id: 'ui', name: 'UI/UX Design', tag: 'RESEARCH FIRST, PIXELS SECOND', color: 'sage', desc: 'Interfaces that make complex workflows easier to understand, with careful attention to hierarchy, usability, accessibility and interaction.', blurb: 'Interfaces, product flows and prototypes designed around real users.' },
  { id: 'ai', name: 'AI & Innovation', tag: 'PRACTICAL IDEAS TURNED INTO PROTOTYPES', color: 'terra', desc: 'AI-enabled prototypes and memory systems — practical ideas turned into working software, with a human always in the decision loop.', blurb: 'AI-enabled prototypes, research and problem-solving systems.' },
];

type Project = {
  name: string; services: string[]; eyebrow: string; subtitle: string; desc: string;
  focus: string; stack: string; repo?: string; live?: string; tone: string; icon: LucideIcon;
  status: 'LIVE' | 'OPEN SOURCE' | 'CONCEPT'; shot?: string;
};
const projects: Project[] = [
  { name: 'OmniRep', services: ['web', 'ui', 'ai'], eyebrow: 'WEB3 · DIGITAL IDENTITY', subtitle: 'Omnichain Reputation Passport', desc: 'Converts activity from multiple testnet wallets into a transparent, explainable and portable on-chain reputation passport.', focus: 'Multi-wallet linking, cross-chain evidence, deterministic scoring, proof verification and on-chain attestations.', stack: 'React · TypeScript · Ethereum Sepolia · Base Sepolia', repo: 'https://github.com/Sanjeevakumarnani/OmniRep-PS64-INNOBLOCK', live: 'https://omni-rep-ps-64-innoblock.vercel.app/', tone: 'omni', icon: Fingerprint, status: 'LIVE', shot: '/images/projects/omnirep.jpg' },
  { name: 'CrisisOps', services: ['web', 'ai'], eyebrow: 'CIVIC TECH · DISASTER RESPONSE', subtitle: 'Disaster Response Memory Engine', desc: 'A persistent operational memory for emergency response, connecting affected people, needs, resources, responders and local constraints — with live public signals from Open-Meteo, IMD, USGS and GDACS. Live demo currently suspended on Render.', focus: 'Provenance-aware operational data, live public signals, CSV import and memory-backed response-plan review.', stack: 'Python · FastAPI · SQLite · Hindsight', repo: 'https://github.com/Sanjeevakumarnani/CrisisOps', tone: 'crisis', icon: RadioTower, status: 'OPEN SOURCE' },
  { name: 'EngramOps', services: ['ai', 'web'], eyebrow: 'ENGINEERING MEMORY · AI', subtitle: 'Failure & Decision Memory', desc: 'A Hindsight-powered memory layer for engineering teams. It turns incidents, changes, root causes, attempted fixes, outcomes and lessons into durable memory, then recalls relevant experience when a change is proposed.', focus: 'Structured incident records, CSV import, historical recall and human-reviewed change-risk analysis.', stack: 'Python · FastAPI · SQLite · Hindsight · Docker', repo: 'https://github.com/Sanjeevakumarnani/EngramOps', tone: 'engram', icon: BrainCircuit, status: 'OPEN SOURCE' },
  { name: 'PulseGuard', services: ['ai', 'web'], eyebrow: 'HEALTH TECH · IBM Z DATATHON 2026', subtitle: 'Hospital Supply Early-Warning', desc: 'Explainable hospital supply shortage early-warning system, built for the IBM Z Datathon 2026.', focus: 'Explainable shortage signals for hospital supply planning.', stack: 'Python · Data systems · IBM Z Datathon 2026', repo: 'https://github.com/Sanjeevakumarnani/PulseGuard-Z-Datathon-2026', tone: 'pulse', icon: ShieldCheck, status: 'OPEN SOURCE' },
  { name: 'SocioSports', services: ['web', 'app', 'ui'], eyebrow: 'WEB APP · COMMUNITY', subtitle: 'Sports community platform', desc: 'A community-first sports platform concept designed to make discovering activities and participating in local sport easier.', focus: 'Typed React components, responsive interfaces, database-backed state and role-aware application flows.', stack: 'React · TypeScript · Tailwind CSS · GSAP', repo: 'https://github.com/Sanjeevakumarnani/SocioSports', tone: 'socio', icon: Users, status: 'OPEN SOURCE' },
  { name: 'CampusWave', services: ['app', 'web'], eyebrow: 'ANDROID · CAMPUS TECHNOLOGY', subtitle: 'Campus radio and student platform', desc: 'A full-stack campus radio experience with a Flask and MySQL backend and a native Android application.', focus: 'Flask backend, MySQL data layer and a native Android client.', stack: 'Flask · Python · MySQL · Kotlin · Jetpack Compose', repo: 'https://github.com/Sanjeevakumarnani/campus-wave-backend-prod', tone: 'campus', icon: Smartphone, status: 'OPEN SOURCE' },
  { name: 'LinkShield', services: ['app', 'ai', 'ui'], eyebrow: 'CYBERSECURITY · HIDEATHON 2025', subtitle: 'Anti-phishing safety concept', desc: 'A link-safety product concept shortlisted in the Top 10 from more than 4,000 ideas at HiDeathon 2025.', focus: 'Real-time link checking and safer-browsing awareness for everyday users.', stack: 'React Native · Capacitor · Supabase · FastAPI', tone: 'link', icon: ShieldCheck, status: 'CONCEPT' },
  { name: 'MediKiosk+', services: ['web', 'ui'], eyebrow: 'PRODUCT DESIGN · HEALTH TECH', subtitle: 'Patient-held clinical intake kiosk', desc: 'Patient intake, token generation, estimated consultation time, doctor console and OPD queue prioritisation in one connected workflow.', focus: 'Intake flow, token + queue logic and a clinician console that stays calm under load.', stack: 'React · PostgreSQL · Prisma · Groq API', tone: 'medi', icon: Workflow, status: 'CONCEPT' },
];

type TimelineEntry = { start: string; date: string; year: string; title: string; org: string; bullets: string[] };
const timeline: TimelineEntry[] = [
  { start: '2026-10', date: 'OCT 2026 — NOW', year: '2026', title: 'Independent developer', org: 'Personal projects · Hackathons', bullets: ['Building web, app and AI-powered products from idea to deployment.', 'Working across product engineering, interface design and technical storytelling.'] },
  { start: '2026-09', date: 'SEP 2026', year: '2026', title: 'OmniRep · CrisisOps · EngramOps', org: 'Three systems shipped in public', bullets: ['OmniRep, CrisisOps and EngramOps all published as public repositories in September 2026.', 'Identity, disaster-response and engineering memory — one connected idea: memory that helps the next decision.'] },
  { start: '2026-07', date: 'JUL 2026 — NOW', year: '2026', title: 'B.Tech · Computer Science & Engineering', org: 'Geethanjali College of Engineering and Technology · Hyderabad', bullets: ['Joined through TG ECET lateral entry.', 'Continuing computer science engineering alongside practical product development.'] },
  { start: '2025-01', date: '2025', year: '2025', title: 'LinkShield · HiDeathon', org: 'AntiPhishers Crew', bullets: ['Shortlisted in the Top 10 from more than 4,000 ideas.', 'Developed an anti-phishing concept focused on safer link awareness.'] },
  { start: '2023-01', date: '2023 — 2026', year: '2023', title: 'Diploma · Computer Science & Engineering', org: 'Brilliant Group of Technical Institutes · Hyderabad', bullets: ['Studied programming, databases, networking and software development.'] },
  { start: '2021-01', date: '2021', year: '2021', title: 'COPA · Computer Operator and Programming Assistant', org: 'Industrial Training Institute · Kalwakurthy', bullets: ['Built foundational skills in computer operations and programming.'] },
].sort((a, b) => (a.start < b.start ? 1 : -1));

const skillGroups = [
  { icon: Code2, title: 'Backend & Web', items: ['Python', 'Flask', 'FastAPI', 'React', 'TypeScript', 'REST APIs'] },
  { icon: Smartphone, title: 'Mobile', items: ['Kotlin', 'Jetpack Compose', 'Android', 'React Native'] },
  { icon: Cloud, title: 'Cloud & Tooling', items: ['AWS EC2', 'AWS RDS', 'Firebase', 'Git', 'Docker', 'Render'] },
  { icon: ShieldCheck, title: 'Security & Web3', items: ['Phishing detection', 'Wallet signatures', 'EIP-712', 'Solidity'] },
  { icon: BrainCircuit, title: 'AI & Product Systems', items: ['AI API integration', 'Hindsight memory', 'Explainable scoring', 'System architecture'] },
];
const marqueeItems = ['React', 'TypeScript', 'Python', 'FastAPI', 'Flask', 'Kotlin', 'Jetpack Compose', 'Solidity', 'EIP-712', 'PostgreSQL', 'MySQL', 'SQLite', 'AWS', 'Docker', 'GSAP', 'Supabase'];

const stats = [
  { value: '8', label: 'Selected builds' },
  { value: '23', label: 'Public repositories' },
  { value: 'Top 10', label: 'of 4,000+ ideas · HiDeathon 2025' },
  { value: '1', label: 'Live demo online' },
  { value: '2021 → 2026', label: 'Building, year after year' },
];

const abilitySkills: [string, string][] = [['Web Development', '90'], ['App Development', '82'], ['UI/UX Design', '85'], ['AI & Product Engineering', '88']];

/* ------------------------------------------------------------------ */
/* PHOTO GALLERY — Sanjeeva's own photos, uploaded 11 Dec 2026.        */
/* 10 unique images (2 duplicates in the upload were dropped).          */
/* ------------------------------------------------------------------ */
type GalleryPhoto = { src: string; w: number; h: number; caption: string; year: string; alt: string; contain?: boolean };
const gallery: GalleryPhoto[] = [
  { src: '/images/gallery/hero-smile.jpg?v=2', w: 1080, h: 1080, caption: 'Golden-hour smile', year: '2024', alt: 'Sanjeeva smiling at sunset in a striped shirt' },
  { src: '/images/gallery/geethanjali-2026.jpg?v=2', w: 900, h: 1600, caption: 'Geethanjali College — CSE / AIML', year: '2026', alt: 'Sanjeeva standing at Geethanjali College of Engineering and Technology, CSE and AIML banners behind him' },
  { src: '/images/gallery/bw-thinking.jpg?v=2', w: 1391, h: 1400, caption: 'Thinking it over', year: '2024', alt: 'Black-and-white photo of Sanjeeva leaning on a wall, thinking, hills and a field behind him' },
  { src: '/images/gallery/back-view-hills.jpg?v=2', w: 1200, h: 1600, caption: 'Looking ahead', year: '2024', alt: 'Sanjeeva from behind in a white shirt, arms on a wall, looking out over green hills' },
  { src: '/images/gallery/black-sitting.jpg?v=2', w: 1541, h: 1541, caption: 'Campus, in black', year: '2024', alt: 'Sanjeeva in a black outfit sitting on a wall on campus, college ID lanyard on' },
  { src: '/images/gallery/scooter-sunset.jpg?v=2', w: 1600, h: 1067, caption: 'Sunset ride', year: '2024', alt: 'Sanjeeva on his scooter at a pink sunset' },
  { src: '/images/gallery/arms-crossed.jpg?v=2', w: 1200, h: 1600, caption: 'Ready for the next build', year: '2024', alt: 'Sanjeeva arms crossed in a dark patterned shirt, field behind him' },
  { src: '/images/gallery/field-black.jpg?v=2', w: 1600, h: 900, caption: 'Field notes', year: '2024', alt: 'Sanjeeva in black standing in a field with hills behind him' },
  { src: '/images/gallery/silence-strength.jpg?v=2', w: 1600, h: 1600, caption: 'In the silence, find strength', year: '2023', alt: 'Black-and-white portrait with the words: In the silence, find strength; in the calm, find peace', contain: true },
  { src: '/images/gallery/denim-jacket.jpg?v=2', w: 1200, h: 1600, caption: 'Denim days', year: '2023', alt: 'Sanjeeva in a denim jacket and clear glasses under a cloudy sky' },
];

/* Reveal-on-scroll wrapper — IntersectionObserver, no extra dependency. */
function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('in-view'); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { el.classList.add('in-view'); io.disconnect(); } });
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function Door({ service, onClick, opening }: { service: Service; onClick: () => void; opening: boolean }) {
  return (
    <button className={`door-card ${service.color} ${opening ? 'opening' : ''}`} onClick={onClick} aria-label={`Open ${service.name} projects`}>
      <span className="door-arch">
        <span className="door-grooves" />
        <span className="door-light" aria-hidden="true" />
        <span className="door-plaque"><b>{service.name.split(' ')[0].toUpperCase()}</b><small>{service.name.includes('UI') ? 'DESIGNER' : service.id === 'ai' ? 'INNOVATION' : 'DEVELOPER'}</small></span>
        <span className="door-handle" />
      </span>
    </button>
  );
}

export default function App() {
  const [clock, setClock] = useState('');
  const [role, setRole] = useState(0);
  const [dark, setDark] = useState(false);
  const [loader, setLoader] = useState(true);
  const [progress, setProgress] = useState(0);
  const [menu, setMenu] = useState(false);
  const [ability, setAbility] = useState(false);
  const [abilityFlipped, setAbilityFlipped] = useState(false);
  const [door, setDoor] = useState(0);
  const [projectView, setProjectView] = useState(false);
  const [opening, setOpening] = useState(false);
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);
  const [activeStory, setActiveStory] = useState(0);
  const [selected, setSelected] = useState<Project | null>(null);
  const [showreel, setShowreel] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [resumeBusy, setResumeBusy] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { resumeRef, downloadResume } = useResumeDownload();
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const activeService = services[door];
  const serviceProjects = useMemo(() => projects.filter((p) => p.services.includes(activeService.id)), [activeService]);

  /* Clock */
  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date()).toLowerCase());
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, []);

  /* Rotating role — clean crossfade, one role at a time, paused when tab hidden */
  useEffect(() => {
    const t = window.setInterval(() => { if (!document.hidden) setRole((v) => (v + 1) % roles.length); }, 3200);
    return () => window.clearInterval(t);
  }, []);

  /* Preloader — real 0→100 counter. Guarded against NaN; always dismisses. */
  useEffect(() => {
    if (!loader) return;
    let n = 0;
    const t = window.setInterval(() => {
      n = Math.min(100, n + 4);
      const safe = Number.isFinite(n) ? n : 0;
      setProgress(safe);
      if (safe >= 100) {
        window.clearInterval(t);
        window.setTimeout(() => setLoader(false), 1100);
      }
    }, 45);
    const failsafe = window.setTimeout(() => setLoader(false), 5000);
    return () => { window.clearInterval(t); window.clearTimeout(failsafe); };
  }, [loader]);

  /* Scroll: progress ring + active timeline entry + hash (no scroll hijacking) */
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScroll(max > 0 ? window.scrollY / max : 0);
      const story = document.getElementById('my-story');
      if (story) {
        const entries = story.querySelectorAll('.story-entry');
        let idx = 0;
        entries.forEach((el, i) => { if (el.getBoundingClientRect().top < window.innerHeight * 0.62) idx = i; });
        setActiveStory(idx);
      }
      const y = window.scrollY;
      const storyTop = document.getElementById('my-story')?.offsetTop ?? Infinity;
      const contactTop = document.getElementById('contact')?.offsetTop ?? Infinity;
      const route = y < window.innerHeight * 0.7 ? '#home' : y < storyTop ? '#work' : y < contactTop ? '#my-story' : '#contact';
      try { if (location.hash !== route) history.replaceState(null, '', route); } catch { /* ignore */ }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock body scroll while an overlay is open */
  useEffect(() => {
    document.body.style.overflow = menu || ability || selected !== null || showreel ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menu, ability, selected, showreel]);

  /* Escape closes overlays */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenu(false); setAbility(false); setSelected(null); setShowreel(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /* Hero mouse parallax — sets CSS vars, no re-renders */
  const onHeroPointer = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !heroRef.current) return;
    const r = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty('--px', String(((e.clientX - r.left) / r.width - 0.5) * 10));
    heroRef.current.style.setProperty('--py', String(((e.clientY - r.top) / r.height - 0.5) * 8));
  };

  const go = (id: string) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); };
  const openDoor = () => {
    setOpening(true);
    window.setTimeout(() => { setProjectView(true); setOpening(false); document.getElementById('work')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); }, 850);
  };
  const closeProjects = () => { setProjectView(false); document.getElementById('doors')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); };
  const openService = (i: number, showWork: boolean) => {
    setDoor(i); setMenu(false);
    if (showWork) { setProjectView(true); window.setTimeout(() => go('work'), 60); } else { setProjectView(false); go('doors'); }
  };
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setCardTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -20, y: ((e.clientX - r.left) / r.width - 0.5) * 22 });
  };
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { window.location.href = `mailto:${EMAIL}`; }
  };
  const copyPhone = async () => {
    try { await navigator.clipboard.writeText(PHONE); setCopiedPhone(true); window.setTimeout(() => setCopiedPhone(false), 2000); } catch { window.location.href = `tel:${PHONE.replace(/\s/g, '')}`; }
  };
  const handleResume = async () => {
    if (resumeBusy) return;
    setResumeBusy(true);
    try { await downloadResume(); } finally { setResumeBusy(false); }
  };
  const submitContact = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  return (
    <main className={`portfolio ${dark ? 'dark-theme' : ''}`}>
      <div className="film-grain" aria-hidden="true" />
      <div className="light-sweep" aria-hidden="true" />

      {/* ---------- CINEMATIC PRELOADER: real 0-100 counter + doors parting ---------- */}
      {loader && (
        <div className="preloader" role="status" aria-label="Loading portfolio">
          <div className={`loader-doors ${progress >= 100 ? 'open' : ''}`} aria-hidden="true"><span className="loader-door left" /><span className="loader-door right" /></div>
          <div className="loader-brand"><b>Sanjeeva Kumar</b><span> · Portfolio</span></div>
          <div className="loader-stack">
            {[['Sanjeeva Kumar', 'chip-name'], ['Web development', 'chip-web'], ['App development', 'chip-app'], ['UI/UX design', 'chip-ui'], ['AI development', 'chip-ai']].map(([v, c], i) => (
              <div key={v} className={`loader-chip ${c}`} style={{ '--i': i } as React.CSSProperties}>{v}</div>
            ))}
          </div>
          <div className="loader-bottom">
            <div><small>OPENING UP THE WORK</small><strong>{String(Number.isFinite(progress) ? progress : 0).padStart(3, '0')}</strong></div>
            <div className="loader-track"><i style={{ width: `${Number.isFinite(progress) ? progress : 0}%` }} /></div>
          </div>
        </div>
      )}

      {/* ---------- HEADER: persistent wordmark + working lamp, fully on-screen ---------- */}
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={(e) => { e.preventDefault(); go('home'); }} aria-label="Sanjeeva Kumar — home">
          <span className="wordmark-mark">SSK</span><span className="wordmark-name">Sanjeeva Kumar</span>
        </a>
        <button className="menu-trigger" onClick={() => setMenu(true)} aria-label="Open menu"><Menu size={21} /></button>
        <div className="local-time"><span>Local time</span><b>{clock || '--:--'}</b></div>
        <button className={`lamp-toggle ${dark ? 'pulled' : ''}`} onClick={() => setDark((v) => !v)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={dark} title={dark ? 'Lights on — switch to light' : 'Lights off — switch to dark'}>
          <span className="lamp-cord" />
          <span className="lamp-bulb">{dark ? <Moon size={11} /> : <Sun size={11} />}</span>
          <span className="lamp-label">{dark ? 'Lights on' : 'Lights off'}</span>
        </button>
      </header>

      {/* ---------- HERO: Ken Burns portrait + showreel video + fixed role pill ---------- */}
      <section className="hero" id="home" ref={heroRef} onPointerMove={onHeroPointer}>
        <div className="hero-copy">
          <p className="hero-kicker"><i /> CSE Student · Developer · Product Builder</p>
          <h1>Hi, I&rsquo;m<br />Sanjeeva.</h1>
          <p className="iam">I build for</p>
          <div className="role-notebook" aria-live="polite">
            <div className="spiral">{Array.from({ length: 13 }, (_, i) => <i key={i} />)}</div>
            <strong key={role}>{roles[role]}</strong>
            <small>0{role + 1} / 0{roles.length}</small>
            <div className="paper-edges" />
          </div>
          <div className="hero-buttons">
            <a className="pill-button dark" href={`mailto:${EMAIL}`}>Start a project <span>→</span></a>
            <button className="pill-button ghost" onClick={() => go('doors')}>See my work</button>
            <button className="pill-button ghost showreel-btn" onClick={() => setShowreel(true)}><Play size={14} /> Watch showreel</button>
          </div>
        </div>
        <div className="hero-portrait ken-burns">
          {!videoFailed && (
            <video className={`hero-video${videoReady ? ' is-ready' : ''}`} autoPlay={ !reducedMotion } muted loop playsInline preload="metadata" poster="/images/gallery/hero-smile.jpg?v=2" aria-label="Showreel: Sanjeeva walking in the studio" onCanPlay={() => setVideoReady(true)} onError={() => { setVideoFailed(true); setVideoReady(false); }}>
              <source src="/videos/hero-walk-portfolio-portrait.mp4?v=2" type="video/mp4" />
            </video>
          )}
          <img className={videoReady && !videoFailed ? 'is-video-ready' : ''} src="/images/gallery/hero-smile.jpg?v=2" width={1080} height={1080} alt="Portrait of Sanjeeva Kumar smiling at sunset" />
          <button className="ability-tab" onClick={() => setAbility(true)}>My ability card <ArrowUpRight size={15} /></button>
        </div>
        <div className="hero-bottom-note"><span>AVAILABLE FOR WORK</span><span>HYDERABAD, INDIA · REMOTE-FIRST</span><button onClick={() => go('doors')}>SCROLL TO EXPLORE ↓</button></div>
      </section>

      {/* ---------- SKILLS MARQUEE ---------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((s, i) => (<span key={i}>{s}<i>✦</i></span>))}
        </div>
      </div>

      {/* ---------- ABOUT ---------- */}
      <section className="about-section" id="about">
        <Reveal>
          <p className="eyebrow">01 / ABOUT</p>
          <h2>Curiosity,<br />made practical.</h2>
          <div className="about-grid">
            <div className="about-lead">
              <p>I am a Computer Science Engineering student at Geethanjali College of Engineering and Technology, continuing after a Diploma in Computer Science Engineering.</p>
              <p>I work across backend and web development, mobile applications, AI-enabled workflows, cloud infrastructure and cybersecurity. I like understanding how the whole system works — not only the screen that people see.</p>
              <p>Recent work includes OmniRep, a portable on-chain reputation passport; CrisisOps, a disaster-response memory engine; and EngramOps, which brings engineering lessons back into future decisions. That work has been recognised too — a Top 10 finish among 4,000+ ideas at HiDeathon 2025.</p>
              <p>Alongside building, I interned with SocioSports at ViranAI Solutions and earlier worked in EDP at Varun Motors. Outside code, I create Telugu vertical videos as @ssk_the_ai — emotional stories made to be shared.</p>
              <div className="about-photos">
                <figure className="about-photo-geethanjali">
                  <img src="/images/gallery/geethanjali-2026.jpg?v=2" width={900} height={1600} loading="lazy" alt="Sanjeeva at Geethanjali College of Engineering and Technology, 2026" />
                  <figcaption>Geethanjali College · CSE / AIML · 2026</figcaption>
                </figure>
                <figure>
                  <img src="/images/gallery/denim-jacket.jpg?v=2" width={1200} height={1600} loading="lazy" alt="Sanjeeva in a denim jacket under a cloudy sky" />
                  <figcaption>Denim days · 2023</figcaption>
                </figure>
              </div>
            </div>
            <div className="about-cards">
              {skillGroups.slice(0, 4).map(({ icon: Icon, title, items }) => (
                <article className="about-card" key={title}>
                  <Icon size={22} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{items.join(' · ')}</p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- STATS BAND ---------- */}
      <section className="stats-band" aria-label="Portfolio in numbers">
        {stats.map((s) => (
          <div className="stat" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
        ))}
      </section>

      {/* ---------- DOORS ---------- */}
      <section className="doors-section" id="doors">
        <div className="section-inner">
          <Reveal>
            <h2>Magic happens<br />behind the doors</h2>
            <div className="service-heading">
              <div><h3>{activeService.name}</h3><small>{activeService.tag}</small></div>
              <div className="door-dots">{services.map((s, i) => <button key={s.id} className={door === i ? 'on' : ''} onClick={() => setDoor(i)} aria-label={s.name} />)}</div>
            </div>
            <div className="door-stage">
              <button className="door-arrow left" onClick={() => setDoor((door + services.length - 1) % services.length)} aria-label="Previous service"><ArrowLeft /></button>
              <Door service={activeService} onClick={openDoor} opening={opening} />
              <button className="door-arrow right" onClick={() => setDoor((door + 1) % services.length)} aria-label="Next service"><ArrowRight /></button>
            </div>
            <p className="door-instruction">TAP THE DOOR TO EXPLORE THE WORK — {serviceProjects.length} PROJECT{serviceProjects.length === 1 ? '' : 'S'} INSIDE</p>
            <div className="services-grid">
              {services.map((s, i) => (
                <button key={s.id} className={`service-chip ${door === i ? 'on' : ''}`} onClick={() => openService(i, true)}>
                  <strong>{s.name}</strong><span>{projects.filter((p) => p.services.includes(s.id)).length} projects</span><ChevronRight size={15} />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- WORK / PROJECT DECK (real filtering, real links, case-study modal) ---------- */}
      <section className={`work-section ${projectView ? 'visible' : ''}`} id="work">
        <div className="work-header">
          <button className="back-door" onClick={closeProjects}><ArrowLeft size={15} /> Back to the doors</button>
          <button className="back-door" onClick={() => setMenu(true)}><Menu size={15} /> Menu</button>
        </div>
        <div className="work-content">
          <p className="eyebrow">SELECTED PROJECTS / {activeService.name.toUpperCase()}</p>
          <h2>{activeService.name}</h2>
          <p className="work-intro">{activeService.desc}</p>
          <div className="project-deck">
            {serviceProjects.map((p, i) => {
              return (
                <article className="project-card" key={p.name} style={{ '--index': i } as React.CSSProperties}>
                  <button className={`project-monitor ${p.tone}`} onClick={() => setSelected(p)} aria-label={`Open ${p.name} case study`}>
                    <span className="project-status">{p.status}</span>
                    <span className="monitor-screen">
                      {p.shot ? (
                        <img className="project-shot" src={p.shot} width={1280} height={610} loading="lazy" alt={`${p.name} — screenshot of the live site`} />
                      ) : (
                        <>
                          <span className="monitor-top"><i /><i /><i /><span>{p.name.toLowerCase()}.app</span></span>
                          <span className="monitor-content"><small>{p.eyebrow}</small><b>{p.name}</b><span>{p.subtitle}</span><span className="monitor-lines" /></span>
                        </>
                      )}
                    </span>
                    <span className="monitor-stand" />
                  </button>
                  <div className="project-info">
                    <small className="eyebrow">{p.eyebrow}</small>
                    <h3>{p.name}</h3>
                    <h4>{p.subtitle}</h4>
                    <p>{p.desc}</p>
                    <div className="project-stack">{p.stack}</div>
                    <div className="project-actions">
                      {p.repo ? (
                        <a href={p.repo} target="_blank" rel="noreferrer">View source <ArrowUpRight size={14} /></a>
                      ) : (
                        <a href={GITHUB} target="_blank" rel="noreferrer" title="No public repository for this concept yet">Concept — no public repo <ArrowUpRight size={14} /></a>
                      )}
                      {p.live && <a className="visit-link" href={p.live} target="_blank" rel="noreferrer">Visit live site <ArrowUpRight size={14} /></a>}
                      <button className="case-btn" onClick={() => setSelected(p)}>Case study <ChevronRight size={14} /></button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {serviceProjects.length === 0 && <p className="work-intro">No projects in this category yet — check the other doors.</p>}
        </div>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section className="skills-section" id="skills">
        <Reveal>
          <p className="eyebrow">02 / CAPABILITIES</p>
          <h2>The tools behind<br />the work.</h2>
          <div className="skills-matrix">
            {skillGroups.map(({ icon: Icon, title, items }) => (
              <article className="skill-card" key={title}>
                <span className="skill-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <div className="skill-tags">{items.map((t) => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------- ACHIEVEMENTS — real facts only ---------- */}
      <section className="achievements" id="achievements">
        <Reveal>
          <p className="eyebrow">03 / PROOF, NOT PROMISES</p>
          <h2>What actually happened.</h2>
          <div className="achievement-grid">
            <article className="achievement-card"><Award size={24} /><strong>Top 10 / 4,000+</strong><span>LinkShield shortlisted in the Top 10 from approximately 4,000 ideas at HiDeathon 2025.</span></article>
            <article className="achievement-card"><BrainCircuit size={24} /><strong>3 memory systems</strong><span>OmniRep, CrisisOps and EngramOps — identity, disaster-response and engineering memory, all public on GitHub.</span></article>
            <article className="achievement-card"><Code2 size={24} /><strong>IBM Z Datathon 2026</strong><span>PulseGuard — an explainable hospital supply shortage early-warning system, built for the IBM Z Datathon 2026.</span></article>
            <article className="achievement-card"><Workflow size={24} /><strong>TG ECET lateral entry</strong><span>Joined B.Tech CSE at Geethanjali College of Engineering and Technology through TG ECET 2026 lateral entry.</span></article>
          </div>
        </Reveal>
      </section>

      {/* ---------- LATEST ON GITHUB ---------- */}
      <section className="latest-section" id="latest">
        <Reveal>
          <p className="eyebrow">04 / LATEST ON GITHUB — SEP 2026</p>
          <h2>Fresh from the workshop.</h2>
          <div className="latest-grid">
            {projects.filter((p) => ['EngramOps', 'CrisisOps', 'PulseGuard'].includes(p.name)).map((p) => {
              const Icon = p.icon;
              return (
                <article className="latest-card" key={p.name}>
                  <span className="latest-icon"><Icon size={20} /></span>
                  <h3>{p.name}</h3>
                  <p>{p.subtitle}</p>
                  <div className="project-actions">
                    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">View source <ArrowUpRight size={14} /></a>}
                    {p.live && <a className="visit-link" href={p.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} /></a>}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="latest-note">23 public repositories on GitHub — explore them all, not just the highlights.</p>
        </Reveal>
      </section>

      {/* ---------- STORY / TIMELINE — sorted by start date, full-opacity text ---------- */}
      <section className="story-section" id="my-story">
        <div className="story-sticky">
          <p>Let&rsquo;s go back in time.</p>
          <strong>{timeline[activeStory]?.year || '2026'}</strong>
          <div className="story-progress"><span>{String(activeStory + 1).padStart(2, '0')} <i>/ {String(timeline.length).padStart(2, '0')}</i></span><div><b style={{ width: `${((activeStory + 1) / timeline.length) * 100}%` }} /></div></div>
          <small>{timeline[activeStory]?.date}</small>
        </div>
        <div className="story-list">
          {timeline.map((m, i) => (
            <article className={`story-entry ${activeStory === i ? 'active' : ''}`} key={m.title}>
              <div className="story-node" />
              <small>{m.date}</small>
              <h3>{m.title}</h3>
              <h4>{m.org}</h4>
              <ul>{m.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- MOMENTS / JOURNEY — photo grid, 2023-2026 ---------- */}
      <section className="gallery-section" id="moments">
        <Reveal>
          <p className="eyebrow">05 / MOMENTS · 2023 — 2026</p>
          <h2>The journey,<br />in frames.</h2>
          <p className="gallery-intro">Campus, sunsets, quiet thinking and loud ambitions — the person behind the projects.</p>
        </Reveal>
        <div className="filmstrip" role="list" aria-label="Photo gallery">
          {gallery.map((g) => (
            <figure className={g.contain ? 'film-frame contain' : 'film-frame'} role="listitem" key={g.src}>
              <img src={g.src} width={g.w} height={g.h} loading="lazy" alt={g.alt} />
              <figcaption><strong>{g.caption}</strong><span>{g.year}</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="film-hint">HOVER A FRAME TO ZOOM</p>
      </section>

      {/* ---------- QUOTE — full-bleed, the words stay legible ---------- */}
      <section className="quote-section" aria-label="A note to self">
        <img src="/images/gallery/silence-strength.jpg?v=2" width={1600} height={1600} loading="lazy" alt="Black-and-white portrait with the words: In the silence, find strength; in the calm, find peace" />
        <p className="quote-caption">2023 · A NOTE TO SELF — CARRIED INTO EVERY BUILD SINCE</p>
      </section>

      {/* ---------- CONTACT — real email, phone, LinkedIn, form, copy button ---------- */}
      <footer className="contact-section" id="contact">
        <div className="contact-main">
          <p className="eyebrow"><i /> AVAILABLE FOR NEW WORK</p>
          <h2>Got a project?<br /><span>Let&rsquo;s build it<br />together.</span></h2>
          <p>I&rsquo;m open to internships, collaborative builds and learning opportunities across software development, AI-enabled tools, cloud, mobile and security-focused engineering.</p>
          <div className="contact-rows">
            <a className="contact-row" href={`mailto:${EMAIL}`}><Mail size={16} /><span>{EMAIL}</span><ArrowUpRight size={14} /></a>
            <button className="contact-row" onClick={copyEmail} type="button">{copied ? <Check size={16} /> : <Copy size={16} />}<span>{copied ? 'Email copied to clipboard' : 'Copy email address'}</span></button>
            <a className="contact-row" href={`tel:${PHONE.replace(/\s/g, '')}`}><Phone size={16} /><span>{PHONE}</span><ArrowUpRight size={14} /></a>
            <button className="contact-row" onClick={copyPhone} type="button">{copiedPhone ? <Check size={16} /> : <Copy size={16} />}<span>{copiedPhone ? 'Phone number copied to clipboard' : 'Copy phone number'}</span></button>
            <a className="contact-row" href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={16} /><span>LinkedIn — ssksanjeevakumar</span><ArrowUpRight size={14} /></a>
            <a className="contact-row" href={GITHUB} target="_blank" rel="noreferrer"><Github size={16} /><span>GitHub — Sanjeevakumarnani</span><ArrowUpRight size={14} /></a>
            <a className="contact-row" href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={16} /><span>Instagram — @ssksanjeevakumar</span><ArrowUpRight size={14} /></a>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <label>Name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
            <label>Message<textarea name="message" rows={4} required placeholder="What are you building?" /></label>
            {formSent && <p className="form-status" aria-live="polite">Your email app should open with this message filled in — review it and press Send there.</p>}
            <button type="submit" className="pill-button light">Open email app <span>→</span></button>
          </form>
          <div className="contact-ctas">
            <button className="pill-button footer-ghost" onClick={handleResume} disabled={resumeBusy}><FileDown size={15} /> {resumeBusy ? 'Generating résumé…' : 'Download résumé (PDF)'}</button>
            <button className="pill-button footer-ghost" onClick={() => go('doors')}>See my work</button>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <b>WORK</b>
            {services.map((s, i) => <button key={s.id} onClick={() => openService(i, true)}>{s.name}</button>)}
            <span>AI &amp; Product Engineering</span>
          </div>
          <div>
            <b>NAVIGATE</b>
            <button onClick={() => go('home')}>Home</button>
            <button onClick={() => go('about')}>About</button>
            <button onClick={() => go('my-story')}>My story</button>
            <button onClick={() => go('contact')}>Contact</button>
          </div>
          <div>
            <b>CONNECT</b>
            <a href={`mailto:${EMAIL}`}>Email <ArrowUpRight size={12} /></a>
            <a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE} <ArrowUpRight size={12} /></a>
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={12} /></a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={12} /></a>
            <span>Hyderabad, India</span>
            <span>Remote-first</span>
          </div>
        </div>
        <div className="copyright">© 2026 SUGURU SANJEEVA KUMAR <span>MADE IN HYDERABAD, INDIA</span></div>
      </footer>

      <button className="back-top" onClick={() => go('home')} aria-label="Scroll to top">
        <span className="progress-ring" style={{ background: `conic-gradient(currentColor ${scroll * 360}deg, transparent 0)` }} />
        <ArrowUp size={18} />
      </button>

      {/* ---------- MENU — with socials, email, every section ---------- */}
      {menu && (
        <div className="menu-overlay" role="dialog" aria-label="Menu">
          <div className="menu-head"><span>✦ &nbsp; Sanjeeva</span><button onClick={() => setMenu(false)}><X size={16} /> CLOSE</button></div>
          <nav>
            {[
              { label: 'Home', fn: () => go('home') },
              { label: 'About', fn: () => go('about') },
              { label: 'Web Development', fn: () => openService(0, true) },
              { label: 'App Development', fn: () => openService(1, true) },
              { label: 'UI/UX Design', fn: () => openService(2, true) },
              { label: 'AI & Innovation', fn: () => openService(3, true) },
              { label: 'My story', fn: () => go('my-story') },
              { label: 'Contact', fn: () => go('contact') },
            ].map((v, i) => (
              <button key={v.label} onClick={v.fn}><small>0{i + 1}</small>{v.label}</button>
            ))}
          </nav>
          <div className="menu-foot">
            LOCAL TIME — {clock.toUpperCase()}<br />
            <a href={`mailto:${EMAIL}`}>{EMAIL} ↗</a><br />
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LINKEDIN ↗</a> · <a href={GITHUB} target="_blank" rel="noreferrer">GITHUB ↗</a>
          </div>
        </div>
      )}

      {/* ---------- ABILITY CARD — real photo, holographic tilt, flip to back ---------- */}
      {ability && (
        <div className="ability-overlay" role="dialog" aria-label="Ability card">
          <button className="overlay-close" onClick={() => setAbility(false)}><X size={15} /> CLOSE</button>
          <div className="ability-kicker">SUGURU SANJEEVA KUMAR <span>ABILITY CARD</span></div>
          <div className="ability-card-wrap" onPointerMove={tilt} onPointerLeave={() => setCardTilt({ x: 0, y: 0 })}>
            <div className={`ability-card ${abilityFlipped ? 'flipped' : ''}`} style={{ transform: `perspective(1000px) rotateX(${cardTilt.x}deg) rotateY(${cardTilt.y}deg)` }}>
              <div className="gold-frame">
                <div className="card-ribbon">SUGURU SANJEEVA KUMAR</div>
                <div className="card-art"><img src="/images/gallery/arms-crossed.jpg?v=2" width={1200} height={1600} alt="Sanjeeva Kumar, arms crossed" /><div className="holo-glare" /></div>
                <div className="card-stats">{abilitySkills.map(([k, v]) => (<div key={k}><span>{k}</span><b>{v}</b><i><em style={{ width: `${v}%` }} /></i></div>))}</div>
                <div className="card-foot"><span><small>LOCATION</small>HYDERABAD, IN</span><span><small>WORKS</small>REMOTELY</span><span><small>STATUS</small>OPEN TO WORK</span></div>
              </div>
              <div className="gold-frame card-back">
                <div className="card-ribbon">WHAT I BUILD</div>
                <ul className="card-back-list">
                  <li>Full-stack web products</li>
                  <li>AI-enabled memory systems</li>
                  <li>Mobile apps &amp; campus tools</li>
                  <li>Security-first engineering</li>
                </ul>
                <button className="pill-button light card-resume" onClick={handleResume} disabled={resumeBusy}><FileDown size={15} /> {resumeBusy ? 'Generating…' : 'Download résumé'}</button>
                <p className="card-back-note">Top 10 / 4,000+ ideas · HiDeathon 2025</p>
              </div>
            </div>
          </div>
          <p className="card-hint">MOVE POINTER TO TILT · <button onClick={() => setAbilityFlipped((v) => !v)}>{abilityFlipped ? 'SHOW FRONT' : 'FLIP CARD'}</button></p>
        </div>
      )}

      {/* ---------- PROJECT CASE-STUDY MODAL ---------- */}
      {selected && (
        <div className="modal-overlay" role="dialog" aria-label={`${selected.name} case study`} onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close case study"><X size={16} /></button>
            <small className="eyebrow">{selected.eyebrow} · {selected.status}</small>
            <h3>{selected.name}</h3>
            <h4>{selected.subtitle}</h4>
            <p>{selected.desc}</p>
            <div className="modal-focus"><strong>BUILD FOCUS</strong><span>{selected.focus}</span></div>
            <div className="project-stack">{selected.stack}</div>
            <div className="project-actions">
              {selected.repo ? <a href={selected.repo} target="_blank" rel="noreferrer">View source <ArrowUpRight size={14} /></a> : <a href={GITHUB} target="_blank" rel="noreferrer">Concept — no public repo <ArrowUpRight size={14} /></a>}
              {selected.live && <a className="visit-link" href={selected.live} target="_blank" rel="noreferrer">Visit live site <ExternalLink size={14} /></a>}
            </div>
          </div>
        </div>
      )}

      {/* ---------- SHOWREEL MODAL ---------- */}
      {showreel && (
        <div className="modal-overlay" role="dialog" aria-label="Showreel" onClick={() => setShowreel(false)}>
          <div className="modal showreel-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowreel(false)} aria-label="Close showreel"><X size={16} /></button>
            <small className="eyebrow">SHOWREEL · 10 SECONDS</small>
            <h3>The walk-in.</h3>
            <video controls autoPlay muted loop playsInline poster="/images/gallery/hero-smile.jpg?v=2">
              <source src="/videos/hero-walk-portfolio-portrait.mp4?v=2" type="video/mp4" />
            </video>
            <p>Shot in the studio — the same walk that opens this portfolio. Full project reels are coming soon; for now, the work speaks in the doors above.</p>
          </div>
        </div>
      )}

      <ResumeHiddenContainer ref={resumeRef} />
    </main>
  );
}
