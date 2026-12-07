'use client';
import {useEffect,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {ArrowDown,ArrowUp,ArrowUpRight,Menu,X,Sun,Moon,Code2} from 'lucide-react';
import {portfolio as p,type Profile} from '@/data/portfolio';
import {Avatar,Carousel,Clock,Cord,Counter,Effects,Magnetic,Reveal,RotatingWord,Tilt} from './Interactions';
import ProjectVisual from './ProjectVisual';
import Contact from './Contact';

// Internship project details from the resume. Keep the existing portfolio data
// for company names, roles, dates and card colours.
const internshipProjects: Record<string, { title: string; subtitle: string; bullets: string[]; tags: string[] }> = {
  'Codec Technologies': {
    title: 'Agentic RAG',
    subtitle: 'Self-Correcting AI Pipeline',
    bullets: [
      'Developed a self-correcting agentic RAG pipeline using Python and LangGraph.',
      'Designed a hallucination-verification module to validate answers against retrieved source data.',
      'Integrated ChromaDB and sentence-transformer embeddings for semantic vector search.',
      'Deployed a Gradio interface to expose reasoning traces for transparency and debugging.',
    ],
    tags: ['Python', 'LangGraph', 'ChromaDB', 'Sentence Transformers', 'Gradio'],
  },
  'EISystems and Technologies': {
    title: 'Currency Converter',
    subtitle: 'Real-Time Desktop Application',
    bullets: [
      'Developed a Python and Tkinter desktop currency converter with real-time exchange rate API integration.',
      'Added voice output using gTTS and Pygame to improve accessibility and interaction.',
      'Implemented modular code, input validation, exception handling and edge-case testing.',
      'Optimized currency data processing and calculations with NumPy and Pandas.',
    ],
    tags: ['Python', 'Tkinter', 'REST API', 'gTTS', 'Pygame', 'NumPy', 'Pandas'],
  },
};

function InternshipProject({ item }: { item: (typeof p.experience)[number] }) {
  const reduced = useReducedMotion();
  const project = internshipProjects[item.company];
  if (!project) return <><div className="metric"><strong>{item.headline}</strong><span>{item.metric}</span></div><p>{item.description}</p></>;
  return (
    <div style={{ marginTop: 'auto', paddingTop: '1.25rem', minWidth: 0 }}>
      <div style={{ borderTop: '1px solid currentColor', opacity: .22, marginBottom: '1rem' }} />
      <div className="mono" style={{ fontSize: '.7rem', opacity: .75, marginBottom: '.5rem' }}>INTERNSHIP PROJECT</div>
      <h4 style={{ fontSize: 'clamp(1.45rem, 2.4vw, 2.4rem)', fontWeight: 800, letterSpacing: '-.045em', lineHeight: 1.12, overflowWrap: 'anywhere' }}>{project.title}</h4>
      <div style={{ fontWeight: 700, fontSize: '.9rem', marginTop: '.5rem' }}>{project.subtitle}</div>
      <ul style={{ listStyle: 'disc', paddingLeft: '1.15rem', margin: '1rem 0', display: 'grid', gap: '.55rem', fontSize: '.9rem', lineHeight: 1.55 }}>
        {project.bullets.map((bullet, i) => (
          <motion.li key={bullet} initial={reduced ? false : { opacity: 0, y: 7 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .3, delay: reduced ? 0 : i * .08 }}>{bullet}</motion.li>
        ))}
      </ul>
      <div className="tags" aria-label="Project technologies" style={{ justifyContent: 'flex-start', gap: '.4rem', margin: '1rem 0 0' }}>
        {project.tags.map(tag => <span key={tag} style={{ borderColor: 'currentColor', fontSize: '.72rem' }}>{tag}</span>)}
      </div>
    </div>
  );
}

function Heading({n,label,title}:{n:string;label:string;title:string}){return <Reveal><div className="section-kicker mono"><span>{n} / {label}</span><span>✳</span></div><h2>{title}</h2></Reveal>}
function ProfileGraph({profile}:{profile:Profile}){const values=profile.history;const reduced=useReducedMotion();if(values.length<2)return <div className="graph-empty"><div aria-hidden className="graph-grid">{Array.from({length:35},(_,i)=><span key={i}/>)}</div><span>{profile.name==='GitHub'?'Activity data not connected':'Rating history pending'}</span></div>;const min=Math.min(...values),max=Math.max(...values);const pts=values.map((v,i)=>`${8+i/(values.length-1)*284},${100-(v-min)/Math.max(max-min,1)*80}`).join(' ');return <svg viewBox="0 0 300 112" role="img" aria-label={`${profile.name} rating history from supplied data`}><motion.polyline points={pts} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={{pathLength:reduced?1:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:reduced?0:1.4}}/></svg>}
export default function Portfolio(){const reduced=useReducedMotion();const [day,setDay]=useState(false),[intro,setIntro]=useState(false),[active,setActive]=useState(''),[menu,setMenu]=useState(false);useEffect(()=>{try{setDay(localStorage.getItem('avijal-theme')==='day')}catch{};if(!matchMedia('(prefers-reduced-motion: reduce)').matches){setIntro(true);const t=setTimeout(()=>setIntro(false),760);return()=>clearTimeout(t)}},[]);useEffect(()=>{document.documentElement.dataset.theme=day?'day':'night';try{localStorage.setItem('avijal-theme',day?'day':'night')}catch{}},[day]);useEffect(()=>{const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)})},{rootMargin:'-15% 0px -55% 0px'});p.nav.forEach(n=>{const el=document.getElementById(n.id);if(el)io.observe(el)});return()=>io.disconnect()},[]);const toggle=()=>setDay(v=>!v);const stickers=['{ }','</>','O(n)','#include'];return <><a className="skip-link" href="#main">Skip to content</a><Effects/><AnimatePresence>{intro&&<motion.div className="intro-screen" aria-hidden initial={{opacity:1}} exit={{opacity:0,transition:{duration:.35}}}><motion.span initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>{p.brand}</motion.span><span className="mono">INITIALISING PORTFOLIO</span></motion.div>}</AnimatePresence>
<header className="navbar"><a href="#top" className="brand" aria-label={`${p.name}, home`}>{p.brand}</a><button type="button" className="mobile-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="nav-links" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button><nav id="nav-links" className={menu?'open':''} aria-label="Primary">{p.nav.map(n=><a key={n.id} className={active===n.id?'active':''} aria-current={active===n.id?'location':undefined} onClick={()=>setMenu(false)} href={`#${n.id}`}>{n.label}</a>)}</nav><div className="nav-end"><button type="button" className="theme-button" onClick={toggle} aria-label="Toggle theme" aria-pressed={day}>{day?<Moon size={17}/>:<Sun size={17}/>}</button><a href="#contact" className="pill nav-cta">{p.labels.talk} <ArrowUpRight size={15}/></a></div></header>
<main id="main"><section className="hero shell" id="top"><div className="hero-watermark" aria-hidden data-parallax>{p.name.toUpperCase()}</div><Cord day={day} toggle={toggle}/><div className="hero-content"><motion.div initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.13}} className="hero-copy"><span className="eyebrow mono"><span className="live-dot"/> AI / ML · PORTFOLIO / 2026</span><p className="intro-line">{p.intro}</p><h1><span>I build</span><span className="sr-only"> intelligent systems.</span><RotatingWord/></h1><div className="paper-tag">{p.tagline}</div><p className="hero-role">{p.role}</p><Clock/></motion.div><motion.div className="hero-avatar" initial={reduced?false:{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.24}}><div className="avatar-halo" aria-hidden/><div className="orbit" aria-hidden/><Avatar/><span className="avatar-caption mono">FIG. 01 / THE HUMAN BEHIND THE CODE</span></motion.div><motion.div className="hero-right" initial={reduced?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.38}}><p>{p.pitch}</p><Magnetic href="#work">{p.labels.heroPrimary} <ArrowUpRight size={17}/></Magnetic><Magnetic href="#profiles" secondary>{p.labels.heroSecondary} <ArrowUpRight size={17}/></Magnetic></motion.div></div><div className="sticker-field" aria-hidden>{stickers.map((s,i)=><motion.span key={s} className={`sticker sticker-${i}`} drag={!reduced} dragMomentum={!reduced} dragConstraints={{left:-90,right:90,top:-80,bottom:80}} dragElastic={.4} whileDrag={{scale:1.1,rotate:8}} animate={reduced?{}:{y:[0,-7,0]}} transition={{repeat:reduced?0:Infinity,duration:3+i,delay:i*.5}}>{s}</motion.span>)}</div><a className="scroll-cue mono" href="#receipts"><ArrowDown size={17}/> {p.labels.scroll}</a><div className="hero-bottom mono"><span>BASED IN INDIA · OPEN TO LEARNING</span><span>01 — 06</span></div></section>
<section id="receipts" className="shell stats"><div className="section-kicker mono"><span>{p.labels.stats}</span><span>BY THE NUMBERS</span></div><div className="stats-grid">{p.stats.map(s=><div key={s.label}><div className="stat-number"><Counter value={s.value} suffix={s.suffix}/><span>✳</span></div><strong>{s.label}</strong><p>{s.detail}</p></div>)}</div></section>
<section id="work" className="shell section work-section"><Heading n="01" label="EXPERIENCE" title={p.labels.work}/><Carousel label="experience cards">{p.experience.map((item,i)=><Tilt key={item.company} className={`experience-card color-${item.color}`}><div className="card-top mono"><span>0{i+1} / EXPERIENCE</span><span>↗</span></div><h3>{item.company}</h3><p className="card-role">{item.role}</p><p className="card-dates mono">{item.dates} {item.location&&`· ${item.location}`}</p><InternshipProject item={item}/></Tilt>)}</Carousel></section>
<section className="shell section sides-section"><Heading n="02" label="MINDSET" title={p.labels.sides}/><div className="sides-grid">{p.sides.map((s,i)=><Reveal key={s.title} delay={i*.12} className={`side-card color-${i?'orange':'blue'}`}><span className="mono">0{i+1} / APPROACH</span><h3>{s.title}<em>{s.subtitle}</em></h3><ol>{s.items.map((t,j)=><motion.li key={t} initial={reduced?false:{opacity:0,x:-10}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:reduced?0:j*.075}}><span className="mono">0{j+1}</span>{t}</motion.li>)}</ol></Reveal>)}<div className="sides-avatar"><Avatar drag/></div></div><div className="skills" aria-label="Technical skills">{p.skills.map(s=><span key={s}>{s}</span>)}</div></section>
<div className="marquee" aria-hidden><div className="marquee-track">{Array.from({length:4},(_,i)=><span key={i}>ALGORITHMS <b>✳</b> MACHINE LEARNING <b>✳</b> BUILD <b>✳</b> ITERATE <b>✳</b> </span>)}</div></div>
<section id="projects" className="shell section projects"><Heading n="03" label="SELECTED PROJECTS" title={p.labels.projects}/>{p.projects.map((project,i)=><article className="flagship" key={project.name}><Reveal className="flagship-copy"><span className="mono section-kicker">0{i+1} / {project.type}</span><h3>{project.name}<span>.</span></h3><h4>{project.title}</h4><p>{project.description}</p><div className="tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-details">{project.details.map((detail,j)=><div key={detail}><span className="mono">0{j+1}</span><p>{detail}</p></div>)}</div></Reveal><Reveal className="visual-wrap"><ProjectVisual project={project}/></Reveal><div className="project-actions">{project.launch?<a className="pill" href={project.launch} target="_blank" rel="noreferrer">Launch <ArrowUpRight size={16}/></a>:<span className="pill disabled">Launch · coming soon</span>}{project.source?<a className="pill secondary" href={project.source} target="_blank" rel="noreferrer">View source <ArrowUpRight size={16}/></a>:<span className="pill secondary disabled">Source link pending</span>}</div></article>)}</section>
<section id="profiles" className="shell section"><Heading n="04" label="CODING PROFILES" title={p.labels.profiles}/><p className="section-lede">Explore my GitHub repositories and LeetCode problem-solving profile.</p><Carousel label="coding profiles">{p.profiles.map(profile=><Tilt key={profile.name} className="profile-card"><span className="mono">{profile.handle?`@${profile.handle}`:'HANDLE PENDING'}</span><h3>{profile.name}</h3><div className="profile-rating">{profile.rating!==null?profile.rating:'—'}<small>{profile.rating!==null?'Rating':'No verified rating'}</small></div><ProfileGraph profile={profile}/><p>{profile.note}</p>{profile.url?<a className="inline-link" href={profile.url} target="_blank" rel="noreferrer">Open profile <ArrowUpRight size={16}/></a>:<span className="muted">Profile link pending</span>}</Tilt>)}</Carousel></section>
{p.notes.length>0&&<section className="shell section"><Heading n="05" label="WRITE-UPS" title={p.labels.notes}/><div className="additional-grid">{p.notes.map(n=><article key={n.title} className="profile-card"><h3>{n.title}</h3><p>{n.description}</p><a href={n.url}>Read ↗</a></article>)}</div></section>}
<section id="contact" className="shell section contact"><Heading n="06" label="CONTACT" title={p.labels.contact}/><Contact/></section></main>
<footer className="shell footer"><span>© {p.year} {p.name}</span><span>{p.labels.footer}</span><a href="#top" className="back-top">Back to top <ArrowUp size={16}/></a></footer></>}
