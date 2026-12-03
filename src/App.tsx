import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Bot,
  Check,
  ChevronRight,
  CircleDot,
  Clipboard,
  Code2,
  Command,
  Cpu,
  ExternalLink,
  Globe2,
  Instagram,
  Mail,
  Menu,
  MousePointer2,
  ServerCog,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';

const email = 'aayushsingh301112@gmail.com';
const instagramUrl = 'https://www.instagram.com/_artist.anshu/';

const roles = [
  'Discord Bot Developer',
  'Website Developer',
  'Python Developer',
  'Automation Enthusiast',
  'Creative Problem Solver',
];

const services = [
  {
    number: '01',
    icon: Bot,
    title: 'Discord Development',
    description: 'Custom bots and community systems that make servers feel considered, capable, and easy to manage.',
    items: ['Custom Discord bots', 'Ticket and application systems', 'Interactive commands and automation'],
  },
  {
    number: '02',
    icon: Globe2,
    title: 'Website Development',
    description: 'Modern, responsive websites that give your idea a clear voice and a smooth path to action.',
    items: ['Business and personal websites', 'Landing pages and dashboards', 'Responsive, thoughtful interfaces'],
  },
  {
    number: '03',
    icon: Cpu,
    title: 'Python & Automation',
    description: 'Useful tools for the repetitive bits, the tricky integrations, and everything in between.',
    items: ['Python-based tools', 'API integrations', 'Custom utilities and scripts'],
  },
  {
    number: '04',
    icon: ServerCog,
    title: 'Deployment & Infrastructure',
    description: 'A steady hand for taking projects from “works on my machine” to dependable and ready to use.',
    items: ['Linux VPS deployment', 'Bot hosting and configuration', 'Backups and troubleshooting'],
  },
];

const projects = [
  {
    title: 'AS Tiers',
    category: 'Discord systems',
    description: 'A Discord-based tiering platform with custom bot functionality, testing systems, ticket workflows, and management features.',
    image: '/images/image.png',
    tags: ['Discord.js', 'Automation', 'Systems'],
  },
  {
    title: 'BladeTiers',
    category: 'Community tooling',
    description: 'A Discord tiering project involving bot development, automation, and community management systems.',
    image: '/images/image copy 2.png',
    tags: ['Python', 'Bots', 'Workflows'],
  },
  {
    title: 'Website Projects',
    category: 'Web experiences',
    description: 'Websites and web-based experiences designed and developed with a focus on clarity, personality, and use.',
    image: '/images/image copy.png',
    gallery: ['/images/image copy.png', '/images/image copy 3.png'],
    tags: ['React', 'Web design', 'Responsive'],
  },
];

const process = [
  ['01', 'Understand', 'Start with the idea, the people it is for, and what success should feel like.'],
  ['02', 'Plan', 'Turn the moving parts into a clear, practical path from first sketch to first release.'],
  ['03', 'Build', 'Make it real with care for the details, then test the moments that matter.'],
  ['04', 'Improve', 'Deliver something useful and keep refining it as the project grows.'],
];

function App() {
  const [activeRole, setActiveRole] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [playfulMessage, setPlayfulMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    const roleTimer = window.setInterval(() => {
      setActiveRole((current) => (current + 1) % roles.length);
    }, 2600);

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
    return () => {
      window.clearInterval(roleTimer);
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightboxImage ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxImage]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Aayush Singh home">
          <span className="brand-mark"><Command size={16} strokeWidth={2.5} /></span>
          <span>Aayush <strong>Singh</strong></span>
        </a>
        <nav className={`desktop-nav ${menuOpen ? 'mobile-open' : ''}`} aria-label="Main navigation">
          <button onClick={() => scrollTo('work')}>Work</button>
          <button onClick={() => scrollTo('services')}>What I do</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <button onClick={() => scrollTo('contact')}>Contact</button>
        </nav>
        <button className="header-cta" onClick={() => scrollTo('contact')}>Let's talk <ArrowUpRight size={15} /></button>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="status-dot" /> Independent developer · building with intent</div>
            <h1>Hi! I'm <span>Aayush</span><br />Singh.</h1>
            <div className="role-line"><span className="role-label">Currently exploring</span><span className="role-value" key={roles[activeRole]}>{roles[activeRole]}</span></div>
            <p className="hero-description">I'm a developer who enjoys turning ideas into functional, useful, and well-designed digital experiences.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => scrollTo('work')}>Explore my work <ArrowDown size={16} /></button>
              <button className="button button-quiet" onClick={() => scrollTo('contact')}>Let's talk <ArrowUpRight size={16} /></button>
            </div>
            <div className="hero-note"><span className="line" /> Open to meaningful projects and collaborations</div>
          </div>
          <div className="hero-visual reveal reveal-delay-1">
            <div className="orbit orbit-large" />
            <div className="orbit orbit-small" />
            <div className="hero-card">
              <div className="window-bar"><span /><span /><span /><small>workspace / aayush</small></div>
              <div className="terminal-content">
                <div className="terminal-line dim">// a small developer's space</div>
                <div className="terminal-line"><span className="purple">const</span> idea <span className="muted">=</span> <span className="yellow">"make it useful"</span></div>
                <div className="terminal-line"><span className="purple">const</span> craft <span className="muted">=</span> [</div>
                <div className="terminal-line indent"><span className="green">"web"</span>, <span className="green">"bots"</span>, <span className="green">"automation"</span></div>
                <div className="terminal-line">];</div>
                <div className="terminal-line blank" />
                <div className="terminal-line"><span className="purple">return</span> <span className="blue">build</span>(idea, craft);<span className="cursor" /></div>
              </div>
              <div className="card-footer"><span><CircleDot size={12} /> Available to build</span><span>01 / 04</span></div>
            </div>
            <div className="floating-chip chip-top"><Sparkles size={14} /> thoughtful details</div>
            <div className="floating-chip chip-bottom"><Zap size={14} /> shipped with care</div>
          </div>
        </section>

        <section className="marquee-band" aria-label="Areas of focus">
          <div className="marquee-track"><span>WEB EXPERIENCES</span><i>•</i><span>DISCORD SYSTEMS</span><i>•</i><span>PYTHON & AUTOMATION</span><i>•</i><span>WEB EXPERIENCES</span><i>•</i><span>DISCORD SYSTEMS</span><i>•</i><span>PYTHON & AUTOMATION</span></div>
        </section>

        <section className="section-wrap intro-section reveal" id="services">
          <div className="section-kicker">01 / What I do</div>
          <div className="intro-heading"><h2>Useful digital work,<br /><em>without the noise.</em></h2><p>From a Discord bot that keeps a community moving to a website that makes an idea easy to understand — I like building things that have a job to do and do it well.</p></div>
          <div className="service-grid">
            {services.map(({ number, icon: Icon, title, description, items }) => (
              <article className="service-card" key={title}>
                <div className="service-top"><span className="service-number">{number}</span><span className="service-icon"><Icon size={21} /></span></div>
                <h3>{title}</h3><p>{description}</p>
                <ul>{items.map((item) => <li key={item}><Check size={14} /> {item}</li>)}</ul>
                <span className="card-arrow"><ArrowUpRight size={18} /></span>
              </article>
            ))}
          </div>
        </section>

        <section className="playful-section section-wrap reveal">
          <div className="playful-copy"><div className="section-kicker">A tiny interruption</div><h2>Looks like a<br /><em>delicious button...</em></h2><p>Some interfaces should be useful. Some should simply make you want to click.</p></div>
          <div className="playful-action"><button className="delicious-button" onClick={() => setPlayfulMessage('Well, that was satisfying. Anyway, let\'s build something!')}><MousePointer2 size={17} /> How about clicking it?</button>{playfulMessage && <div className="playful-message"><Sparkles size={15} /> {playfulMessage}</div>}</div>
        </section>

        <section className="section-wrap projects-section" id="work">
          <div className="section-heading reveal"><div><div className="section-kicker">02 / Selected work</div><h2>Things I've helped<br /><em>bring to life.</em></h2></div><p>A few glimpses into projects built around communities, systems, and the web. Click an image to take a closer look.</p></div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`project-card project-${index + 1} reveal`} key={project.title}>
                <button className="project-image-button" onClick={() => setLightboxImage(project.image)} aria-label={`Open ${project.title} preview`}><img src={project.image} alt={`${project.title} project preview`} /><span className="image-overlay"><ExternalLink size={19} /> View preview</span></button>
                <div className="project-details"><div className="project-meta"><span>{project.category}</span><span>0{index + 1}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button className="text-link" onClick={() => scrollTo('contact')}>Request a walkthrough <ChevronRight size={15} /></button></div>
                {project.gallery && <div className="project-gallery">{project.gallery.map((image) => <button key={image} onClick={() => setLightboxImage(image)} aria-label={`Open ${project.title} gallery image`}><img src={image} alt="Website project detail" /></button>)}</div>}
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-grid"><div className="about-label reveal"><div className="section-kicker">03 / A little about me</div><div className="about-stamp"><img src="/images/image copy 4.png" alt="Red and black spider emblem" /><div className="about-stamp-overlay"><Code2 size={22} /><span>Curious by<br />default.</span></div></div></div><div className="about-copy reveal reveal-delay-1"><h2>A person behind<br /><em>the projects.</em></h2><p>I'm Aayush Singh, a student and developer passionate about technology, programming, and building things that solve real problems.</p><p>I enjoy experimenting with new ideas, learning new technologies, and developing projects independently.</p><p>For me, development isn't just about writing code. It's about understanding an idea and turning it into something people can actually use.</p></div></div>
        </section>

        <section className="section-wrap process-section reveal"><div className="section-kicker">04 / My approach</div><div className="process-heading"><h2>A clear path from<br /><em>thought to done.</em></h2><p>Good work is a conversation. This is how I keep it moving in the right direction.</p></div><div className="process-grid">{process.map(([number, title, description]) => <div className="process-step" key={number}><span className="process-number">{number}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>

        <section className="contact-section section-wrap reveal" id="contact"><div className="contact-card"><div className="contact-glow" /><div className="section-kicker">05 / Start a conversation</div><h2>Have something<br /><em>in mind?</em></h2><p>Whether it's a website, Discord bot, automation tool, or a completely new idea, I'd love to hear about it.</p><div className="contact-links"><a className="email-link" href={`mailto:${email}`}><Mail size={18} />{email}<ArrowUpRight size={21} /></a><a className="social-link" href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={18} /><span>_artist.anshu</span><ExternalLink size={15} /></a></div><div className="contact-actions"><button className="button button-primary" onClick={copyEmail}>{copied ? <Check size={16} /> : <Clipboard size={16} />} {copied ? 'Email copied' : 'Copy email'}</button><a className="button button-outline" href={`mailto:${email}`}>Contact me <Mail size={16} /></a></div></div></section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand" href="#top"><span className="brand-mark"><Command size={16} strokeWidth={2.5} /></span><span>Aayush <strong>Singh</strong></span></a><p>Designed & built by Aayush Singh.</p><button className="back-top" onClick={() => scrollTo('top')}>Back to top <ArrowUp size={15} /></button><span className="footer-year">© {new Date().getFullYear()}</span></footer>

      {lightboxImage && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project preview" onClick={() => setLightboxImage(null)}><button className="lightbox-close" onClick={() => setLightboxImage(null)} aria-label="Close preview"><X size={22} /></button><img src={lightboxImage} alt="Expanded project preview" onClick={(event) => event.stopPropagation()} /></div>}
      {copied && <div className="toast"><Check size={15} /> Email copied to clipboard</div>}
    </div>
  );
}

export default App;
