'use client'

import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Cloud,
  Database,
  Globe2,
  Layers3,
  LockKeyhole,
  Menu,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react'

const logoUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Team.logo-N8IRppYHDv47v0cYpjRUHBRkka8DDH.png'

const services = [
  { icon: Sparkles, title: 'UI/UX Design', text: 'Interfaces that make complex products feel clear, confident, and easy to use.' },
  { icon: Globe2, title: 'Web Development', text: 'Fast, resilient web experiences engineered around your customers and your goals.' },
  { icon: Smartphone, title: 'Mobile Apps', text: 'Thoughtful iOS and Android products that feel native from the first tap.' },
  { icon: Database, title: 'Backend Development', text: 'Secure, scalable systems that keep your product reliable as it grows.' },
  { icon: Layers3, title: 'API Integration', text: 'Connected ecosystems that move your data and workflows forward.' },
  { icon: Cloud, title: 'Cloud Solutions', text: 'Cloud foundations designed for performance, flexibility, and operational calm.' },
  { icon: LockKeyhole, title: 'Cybersecurity', text: 'Practical security built into the architecture, not bolted on afterward.' },
]

const projects = [
  { number: '01', title: 'Product foundations', type: 'Digital product engineering', text: 'A considered starting point for teams turning an ambitious product idea into a dependable digital experience.' },
  { number: '02', title: 'Connected systems', type: 'Platform & API integration', text: 'A systems-minded approach to bringing products, services, and data together without unnecessary complexity.' },
  { number: '03', title: 'Clarity at scale', type: 'Experience design', text: 'A clear interface language for software that needs to support real people and real decisions.' },
]

function Logo({ footer = false }: { footer?: boolean }) {
  return <img src={logoUrl} alt="TechPioneers logo" className={footer ? 'site-logo site-logo-footer' : 'site-logo'} />
}

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#top" onClick={close}><Logo /><span>TECH<span>PIONEERS</span></span></a>
        <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#services" onClick={close}>Services</a>
          <a href="#work" onClick={close}>Our work</a>
          <a href="#about" onClick={close}>About</a>
          <a href="#contact" onClick={close}>Contact</a>
        </nav>
        <a className="button button-small nav-cta" href="#contact">Start a project <ArrowUpRight size={15} /></a>
        <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}

function SectionIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="section-intro"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p className="intro-copy">{copy}</p>}</div>
}

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle')
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('submitted')
  }
  if (status === 'submitted') return <div className="form-success"><div className="success-icon"><Check /></div><h3>Thank you for reaching out.</h3><p>Your project brief is ready for review. Connect a submission service to route enquiries to your team.</p><button className="text-link" onClick={() => setStatus('idle')}>Send another brief <ArrowUpRight size={16} /></button></div>
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-grid"><label>Name<input required name="name" placeholder="Your name" /></label><label>Work email<input required type="email" name="email" placeholder="you@company.com" /></label><label>Company<input name="company" placeholder="Company name" /></label><label>Required service<select required name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label><label>Project budget<select name="budget" defaultValue=""><option value="" disabled>Select a range</option><option>Under $25k</option><option>$25k – $75k</option><option>$75k – $150k</option><option>$150k+</option></select></label></div>
    <label>Project description<textarea required name="description" rows={5} placeholder="Tell us what you are building, where you are today, and what success looks like." /></label>
    <button className="button" type="submit">Send project brief <ArrowUpRight size={17} /></button>
    <p className="form-note">This form is a front-end preview. Connect your preferred submission service before launch.</p>
  </form>
}

export default function Page() {
  return <main id="top"><Header /><section className="hero"><div className="container hero-grid"><div className="hero-copy"><p className="eyebrow">Software development partner</p><h1>Build what&apos;s <em>next.</em><br />Build it right.</h1><p className="hero-text">TechPioneers helps ambitious teams turn complex ideas into dependable digital products — from first sketch to lasting system.</p><div className="hero-actions"><a className="button" href="#contact">Start a project <ArrowUpRight size={17} /></a><a className="text-link" href="#work">Explore our work <ArrowUpRight size={16} /></a></div></div><div className="hero-art" aria-label="Abstract software architecture visual"><div className="art-frame"><div className="art-top"><span>TP / SYSTEMS</span><span>01 — 04</span></div><div className="art-lines"><span /><span /><span /><span /></div><div className="art-core"><Code2 size={42} strokeWidth={1.2} /><strong>Build<br />with intent.</strong></div><div className="art-bottom"><span>PRODUCT ENGINEERING</span><span>2024—NOW</span></div></div></div></div><div className="container hero-meta"><span>Strategy</span><span>Design</span><span>Engineering</span><span>Scale</span></div></section><section className="statement"><div className="container statement-grid"><p className="eyebrow">Our point of view</p><p className="statement-text">The best software feels inevitable. We bring clarity to the hard parts so your product can move with purpose.</p></div></section><section id="services" className="section"><div className="container"><SectionIntro eyebrow="Capabilities" title="From first principles to final polish." copy="A senior, cross-functional team for the moments when software matters." /><div className="service-grid">{services.map((service, index) => { const Icon = service.icon; return <article className="service-card" key={service.title}><span className="card-index">0{index + 1}</span><Icon className="service-icon" size={22} strokeWidth={1.5} /><h3>{service.title}</h3><p>{service.text}</p><a className="card-link" href="#contact" aria-label={`Discuss ${service.title}`}>Discuss this service <ArrowUpRight size={15} /></a></article> })}</div></div></section><section id="work" className="section section-muted"><div className="container"><SectionIntro eyebrow="Selected work" title="Good work starts with a good question." /><div className="project-list">{projects.map((project) => <article className="project-row" key={project.number}><span className="project-number">{project.number}</span><div><p className="project-type">{project.type}</p><h3>{project.title}</h3></div><p className="project-text">{project.text}</p><ArrowUpRight className="project-arrow" size={22} /></article>)}</div><p className="placeholder-note">Case study details are intentionally limited until project information is provided.</p></div></section><section id="about" className="section"><div className="container about-grid"><SectionIntro eyebrow="Why TechPioneers" title="A steady hand for ambitious software." copy="We are a professional software development team focused on building reliable digital products. Our work is thoughtful, direct, and grounded in the realities of shipping." /><div className="principles"><div><span>01</span><h3>Clarity over noise</h3><p>We make decisions visible, trade-offs explicit, and progress easy to understand.</p></div><div><span>02</span><h3>Craft with consequence</h3><p>Every detail should make the product more useful, more trusted, or easier to maintain.</p></div><div><span>03</span><h3>Built to last</h3><p>We think beyond launch day, creating foundations your team can keep building on.</p></div></div></div></section><section className="section tech-section"><div className="container tech-grid"><div><p className="eyebrow">Technologies & capabilities</p><h2>Modern tools.<br /><em>Human judgment.</em></h2></div><div className="tech-list"><span>TypeScript</span><span>React & Next.js</span><span>Node.js</span><span>PostgreSQL</span><span>Cloud infrastructure</span><span>Design systems</span></div></div></section><section id="contact" className="section contact-section"><div className="container contact-grid"><div><p className="eyebrow">Start a conversation</p><h2>Have a hard problem?<br /><em>Let&apos;s make it clear.</em></h2><p className="intro-copy">Tell us a little about what you are building. We&apos;ll come back with thoughtful questions and a practical next step.</p><div className="contact-details"><a href="mailto:hello@techpioneers.dev">hello@techpioneers.dev <ArrowUpRight size={15} /></a><span>Available for selected engagements</span></div></div><ContactForm /></div></section><footer className="site-footer"><div className="container footer-top"><a className="brand" href="#top"><Logo footer /><span>TECH<span>PIONEERS</span></span></a><p>Software for what&apos;s next.</p><a className="text-link" href="#top">Back to top <ChevronDown size={15} className="rotate-180" /></a></div><div className="container footer-bottom"><span>© 2024 TechPioneers</span><span>Built with intent.</span><span>Privacy / Terms</span></div></footer></main>
}
