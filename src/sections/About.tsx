import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CloudCog,
  Code2,
  GraduationCap,
  MapPin,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

type AboutCard = {
  n: string;
  Icon: LucideIcon;
  title: string;
  text: string;
  proof: string;
};

const cards: AboutCard[] = [
  {
    n: '01',
    Icon: Code2,
    title: 'Full-stack systems',
    text: 'Web apps, APIs and data — designed as one connected system, not a pile of screens.',
    proof: 'OmniRep · CrisisOps · MediKiosk+',
  },
  {
    n: '02',
    Icon: BrainCircuit,
    title: 'AI that remembers',
    text: 'Memory engines that keep decisions, incidents and lessons — so the next build starts smarter.',
    proof: 'EngramOps · CrisisOps',
  },
  {
    n: '03',
    Icon: ShieldCheck,
    title: 'Security-first tools',
    text: 'Phishing protection and wallet-proof verification, built with the attacker in mind.',
    proof: 'LinkShield — Top 10 / 4,000+ ideas',
  },
  {
    n: '04',
    Icon: CloudCog,
    title: 'Cloud & mobile',
    text: 'Deployed, connected products — from Android apps to AWS-backed backends that stay up.',
    proof: 'CampusWave · AWS EC2 / RDS',
  },
];

const stats = [
  { value: '07', label: 'Selected builds shipped' },
  { value: 'Top 10', label: 'HiDeathon 2025 · out of 4,000+ ideas' },
  { value: '2021', label: 'Building since COPA, ITI Kalwakurthy' },
  { value: '03', label: 'Lanes — web · mobile · AI + security' },
];

const journey = [
  { year: '2021', text: 'COPA — first code, ITI Kalwakurthy' },
  { year: '2023', text: 'Diploma in CSE, Brilliant Group, Hyderabad' },
  { year: '2025', text: 'LinkShield — Top 10 at HiDeathon' },
  { year: '2026', text: 'B.Tech CSE, GCET Hyderabad · OmniRep' },
];

const marquee = ['Full-stack', 'AI memory', 'Security', 'Cloud', 'Mobile', 'Product design'];

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 78%' },
        },
      );
      gsap.fromTo(
        '.about-portrait img',
        { scale: 1.12 },
        {
          scale: 1,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 78%' },
        },
      );
    }, ref);
    return () => context.revert();
  }, []);

  return (
    <section ref={ref} id="about" className="about-section" aria-label="About Sanjeeva Kumar">
      <div className="about-inner">
        <div className="about-head about-reveal">
          <p className="about-kicker">
            <span>01 / About</span>
            <span>The person behind the work</span>
          </p>
          <h2>
            I don&rsquo;t just build screens.
            <span> I build systems that remember, protect &amp; work.</span>
          </h2>
        </div>

        <div className="about-grid">
          <figure className="about-portrait about-reveal">
            <img
              src={`${import.meta.env.BASE_URL}images/portrait-normal.jpg`}
              alt="Portrait of Suguru Sanjeeva Kumar"
              width="410"
              height="540"
              loading="lazy"
              decoding="async"
            />
            <div className="about-scan" aria-hidden="true" />
            <span className="about-corner tl" aria-hidden="true" />
            <span className="about-corner tr" aria-hidden="true" />
            <span className="about-corner bl" aria-hidden="true" />
            <span className="about-corner br" aria-hidden="true" />
            <figcaption>
              <strong>Suguru Sanjeeva Kumar</strong>
              <span>
                <MapPin size={12} aria-hidden="true" /> Hyderabad, India
              </span>
            </figcaption>
            <span className="about-avail">
              <i aria-hidden="true" /> Available for internships &amp; collabs
            </span>
          </figure>

          <div className="about-copy">
            <p className="about-lead about-reveal">
              I&rsquo;m a Computer Science Engineering student at{' '}
              <strong>Geethanjali College of Engineering and Technology, Hyderabad</strong> —
              lateral entry through TG ECET 2026, after a Diploma in CSE and COPA training
              that started in 2021.
            </p>
            <p className="about-reveal">
              I work across backend and web development, mobile apps, AI-enabled workflows,
              cloud infrastructure and cybersecurity. I like understanding how the{' '}
              <em>whole system</em> works — not only the screen people see.
            </p>
            <p className="about-reveal">
              Recent work: <strong>OmniRep</strong>, a portable on-chain reputation passport;{' '}
              <strong>CrisisOps</strong>, a disaster-response memory engine; and{' '}
              <strong>EngramOps</strong>, which brings engineering lessons back into future
              decisions. <strong>LinkShield</strong> was shortlisted in the{' '}
              <strong>Top 10 from 4,000+ ideas</strong> at HiDeathon 2025.
            </p>

            <div className="about-now about-reveal">
              <GraduationCap size={18} aria-hidden="true" />
              <div>
                <strong>Right now</strong>
                <span>B.Tech CSE · building OmniRep, CrisisOps &amp; EngramOps · open to internships</span>
              </div>
            </div>

            <div className="about-actions about-reveal">
              <a className="pill-button dark" href="#doors">
                See my work <span>→</span>
              </a>
              <a
                className="about-link"
                href="https://www.linkedin.com/in/ssksanjeevakumar"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                className="about-link"
                href="https://github.com/Sanjeevakumarnani"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <dl className="about-stats">
          {stats.map(({ value, label }) => (
            <div className="about-stat about-reveal" key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>

        <div className="about-cards">
          {cards.map(({ n, Icon, title, text, proof }) => (
            <article className="about-item about-reveal" key={n}>
              <div className="about-card-top">
                <span className="card-index">{n}</span>
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="about-proof">{proof}</span>
            </article>
          ))}
        </div>

        <ol className="about-journey">
          {journey.map(({ year, text }) => (
            <li className="about-reveal" key={year}>
              <strong>{year}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="about-marquee" aria-hidden="true">
        <div className="about-marquee-track">
          {[...marquee, ...marquee].map((word, i) => (
            <span key={i}>
              {word} <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <a href="#contact" className="about-cta about-reveal">
        <span>Have an idea? Let&rsquo;s build it well.</span>
        <ArrowRight size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
