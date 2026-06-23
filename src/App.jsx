import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ExternalLink, BookOpen, Brain, Users, Heart, Activity,
  FlaskConical, Menu, X, ArrowUpRight, GraduationCap,
  Sparkles, Globe, Shield, Eye, Lightbulb, Calendar,
  ChevronDown, Lock, Pause
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'Research', href: '#research' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Branches', href: '#branches' },
  { label: 'About', href: '#about' },
]

const SUB_DISCIPLINES = [
  { label: 'All', match: null },
  { label: 'Cognitive', match: 'cognitive' },
  { label: 'Clinical', match: 'clinical' },
  { label: 'Developmental', match: 'developmental' },
  { label: 'Social', match: 'social' },
  { label: 'Neuroscience', match: 'neuroscience' },
  { label: 'Sports', match: 'sport' },
]

const TIMELINE_DATA = [
  {
    year: 1943,
    theorist: 'Abraham Maslow',
    theory: 'Hierarchy of Needs',
    description: 'Human motivation progresses through stages from basic physiological needs to self-actualisation.',
    modern: 'Self-Determination Theory (Deci & Ryan, 2000)',
    modernYear: 2000,
    current: 'Wellbeing science, flourishing frameworks, and positive psychology interventions',
    color: 'accent',
  },
  {
    year: 1961,
    theorist: 'Albert Bandura',
    theory: 'Social Learning Theory',
    description: 'People learn behaviours through observation, imitation, and modelling of others.',
    modern: 'Social Cognitive Theory (Bandura, 1986)',
    modernYear: 1986,
    current: 'Digital media influence, vicarious learning in online environments, and AI-mediated behaviour change',
    color: 'accent-secondary',
  },
  {
    year: 1967,
    theorist: 'Aaron Beck',
    theory: 'Cognitive Model of Depression',
    description: 'Negative thought patterns (cognitive triad) maintain and deepen depressive states.',
    modern: 'Cognitive Behavioural Therapy (CBT)',
    modernYear: 1990,
    current: 'Digital CBT platforms, AI-assisted therapy, and third-wave approaches like ACT and MBCT',
    color: 'accent',
  },
  {
    year: 1977,
    theorist: 'Albert Bandura',
    theory: 'Self-Efficacy Theory',
    description: "Belief in one's own capabilities is a central mechanism of human agency and performance.",
    modern: 'Performance Psychology & Sport Science',
    modernYear: 2010,
    current: 'Growth mindset research, grit, and resilience training in elite sport and education',
    color: 'accent-secondary',
  },
  {
    year: 1979,
    theorist: 'Kahneman & Tversky',
    theory: 'Prospect Theory',
    description: 'People evaluate losses and gains asymmetrically, violating classical rational-choice assumptions.',
    modern: 'Behavioural Economics (Nobel Prize, 2002)',
    modernYear: 2002,
    current: 'Nudge theory, decision architecture, and public health behaviour-change campaigns',
    color: 'accent',
  },
]

const BRANCHES = [
  { name: 'Cognitive Psychology', icon: Brain, description: 'Mental processes including attention, memory, perception, language, and problem-solving', count: 180000 },
  { name: 'Clinical Psychology', icon: Heart, description: 'Assessment, diagnosis, and treatment of mental illness and psychological distress', count: 250000 },
  { name: 'Developmental Psychology', icon: Users, description: 'How people grow, change, and adapt across the entire human lifespan', count: 120000 },
  { name: 'Social Psychology', icon: Globe, description: 'How thoughts, feelings, and behaviours are shaped by the presence of others', count: 150000 },
  { name: 'Sports & Exercise', icon: Activity, description: 'Psychology of athletic performance, motivation, exercise adherence, and physical wellbeing', count: 45000 },
  { name: 'Neuropsychology', icon: FlaskConical, description: 'Brain-behaviour relationships, neural mechanisms, and cognitive neuroscience', count: 95000 },
]

// ── Hooks ─────────────────────────────────────────────

function useResearchHighlights() {
  const [highlights, setHighlights] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/research-highlights.json')
      .then(r => r.json())
      .then(setHighlights)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return { highlights, loading }
}

// ── CountUp ───────────────────────────────────────────

function CountUp({ end, suffix = '', duration = 2000 }) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const startTs = performance.now()
        const tick = (now) => {
          const t = Math.min(1, (now - startTs) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          setValue(Math.round(end * eased))
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end, duration])

  return <span ref={ref} className="tabular-nums">{value.toLocaleString()}{suffix}</span>
}

// ── Floating Particles ────────────────────────────────

function FloatingParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: 60 + Math.random() * 40,
      size: 2 + Math.random() * 4,
      opacity: 0.15 + Math.random() * 0.35,
      duration: 10 + Math.random() * 12,
      delay: Math.random() * 8,
    })), [])

  const lines = useMemo(() => {
    const l = []
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].left - particles[j].left
        const dy = particles[i].top - particles[j].top
        if (Math.sqrt(dx * dx + dy * dy) < 18) {
          l.push({ x1: particles[i].left, y1: particles[i].top, x2: particles[j].left, y2: particles[j].top, id: `${i}-${j}` })
        }
      }
    }
    return l.slice(0, 10)
  }, [particles])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        {lines.map(l => (
          <line key={l.id} x1={`${l.x1}%`} y1={`${l.y1}%`} x2={`${l.x2}%`} y2={`${l.y2}%`}
            stroke="#C8A951" strokeWidth="0.5" opacity="0.15" />
        ))}
      </svg>
      {particles.map(p => (
        <div key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            backgroundColor: '#C8A951',
            opacity: p.opacity,
            animation: `particle-drift ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

// ── Navbar ────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-primary/5 shadow-sm' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className={`flex items-center justify-between ${scrolled ? 'py-3' : 'py-5'} transition-all duration-500`}>
          <a href="#" className="font-display text-2xl font-bold gradient-text">agog</a>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href}
                className={`font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${scrolled ? 'text-muted hover:text-primary' : 'text-white/70 hover:text-accent'}`}>
                {l.label}
              </a>
            ))}
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden p-2 ${scrolled ? 'text-primary' : 'text-white'}`} aria-label="Toggle menu">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden fixed inset-0 bg-primary/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8">
          <button onClick={() => setMenuOpen(false)} className="absolute top-6 right-6 text-white p-2" aria-label="Close menu">
            <X size={28} />
          </button>
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
              className="font-display text-3xl text-white hover:text-accent transition-colors">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

// ── Hero ──────────────────────────────────────────────

function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-overline', { y: 20, opacity: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' })
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, delay: 0.5, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, delay: 0.7, ease: 'power3.out' })
      gsap.from('.hero-sub', { y: 24, opacity: 0, duration: 0.8, delay: 0.9, ease: 'power3.out' })
      gsap.from('.hero-cta', { y: 24, opacity: 0, duration: 0.6, delay: 1.1, ease: 'power3.out' })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={ref} className="relative min-h-[100dvh] overflow-hidden flex items-center">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <FloatingParticles />
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-32">
        <p className="hero-overline font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-8">
          Psychology Research Portal
        </p>
        <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold text-white tracking-tight leading-[0.95] max-w-5xl">
          <span className="hero-line-1 block">Explore the</span>
          <span className="hero-line-2 block font-serif italic font-normal text-accent/90 mt-2">Science of Mind</span>
        </h1>
        <p className="hero-sub mt-8 max-w-2xl text-white/60 text-base sm:text-lg leading-relaxed">
          Foundational theories, curated highlights, and research across every branch of psychological science — from Maslow to the latest peer-reviewed studies.
        </p>
        <div className="hero-cta mt-10 flex flex-wrap gap-4">
          <a href="#highlights"
            className="magnetic-btn inline-flex items-center gap-2 bg-accent text-primary px-7 py-3.5 rounded-full font-semibold text-sm shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-shadow">
            Explore Research <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="#timeline"
            className="magnetic-btn inline-flex items-center gap-2 border border-white/20 text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:border-white/40 transition-colors">
            <BookOpen className="h-4 w-4" /> View Timeline
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <ChevronDown className="h-6 w-6 text-white/30" />
      </div>
    </section>
  )
}

// ── Research Feed (Paused) ────────────────────────────

function ResearchFeed() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.feed-content', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        y: 30, opacity: 0, duration: 0.7, ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="research" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">Live Feed</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary tracking-tight">Latest Research</h2>
          <p className="font-serif italic text-lg text-muted mt-3">Peer-reviewed psychology papers from OpenAlex</p>
        </div>

        <div className="flex gap-2 mb-10 overflow-x-auto scrollbar-hide pb-2">
          {SUB_DISCIPLINES.map(d => (
            <span key={d.label}
              className={`font-mono text-[11px] uppercase tracking-wider px-4 py-2 rounded-full whitespace-nowrap ${
                d.label === 'All'
                  ? 'bg-primary/5 text-primary/40 font-semibold'
                  : 'bg-primary/5 text-muted/40'
              }`}>
              {d.label}
            </span>
          ))}
        </div>

        <div className="feed-content glass-dark rounded-3xl p-10 sm:p-14 text-center">
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
            <Pause className="h-8 w-8 text-accent" />
          </div>
          <h3 className="font-display text-xl font-semibold text-primary mb-2">Live Feed Paused</h3>
          <p className="text-muted max-w-md mx-auto leading-relaxed">
            The OpenAlex live data feed is currently paused. When enabled, this section displays the 12 most recent peer-reviewed psychology papers with sub-discipline filtering.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-wider text-accent/60 mt-6">
            Re-enable in App.jsx to connect
          </p>
        </div>
      </div>
    </section>
  )
}

// ── Research Timeline ─────────────────────────────────

function ResearchTimeline() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.timeline-card')
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          gsap.to(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top top+=100',
              end: '+=500',
              scrub: 1,
            },
            scale: 0.92,
            filter: 'blur(4px) saturate(0.7)',
            opacity: 0.4,
            ease: 'none',
          })
        }
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="timeline" ref={containerRef} className="relative py-24 sm:py-32 bg-deep">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">Foundations → Present</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary tracking-tight">Research Timeline</h2>
          <p className="font-serif italic text-lg text-muted mt-3">How foundational theories evolved into modern psychological science</p>
        </div>

        <div className="relative" style={{ minHeight: `${TIMELINE_DATA.length * 420}px` }}>
          {TIMELINE_DATA.map((item, i) => (
            <div key={i} className="timeline-card sticky top-24 mb-8" style={{ zIndex: i + 1 }}>
              <div className={`bg-white rounded-3xl p-8 sm:p-10 shadow-sm border ${item.color === 'accent' ? 'border-accent/15' : 'border-accent-secondary/15'}`}>
                <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`font-mono text-3xl font-bold ${item.color === 'accent' ? 'text-accent' : 'text-accent-secondary'}`}>
                        {item.year}
                      </span>
                      <div className={`h-px flex-1 ${item.color === 'accent' ? 'bg-accent/20' : 'bg-accent-secondary/20'}`} />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-primary mb-1">{item.theory}</h3>
                    <p className="font-serif italic text-muted mb-3">{item.theorist}</p>
                    <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                  </div>

                  <div className="hidden lg:flex items-center px-6">
                    <div className="flex flex-col items-center gap-1">
                      <div className={`w-px h-8 ${item.color === 'accent' ? 'bg-accent/30' : 'bg-accent-secondary/30'}`} />
                      <ArrowUpRight className={`h-5 w-5 rotate-90 ${item.color === 'accent' ? 'text-accent' : 'text-accent-secondary'}`} />
                      <div className={`w-px h-8 ${item.color === 'accent' ? 'bg-accent/30' : 'bg-accent-secondary/30'}`} />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-mono text-lg text-muted">{item.modernYear}</span>
                      <div className="h-px flex-1 bg-primary/10" />
                      <span className="font-mono text-[10px] text-accent tracking-wider uppercase">Present</span>
                    </div>
                    <h4 className="font-display text-lg font-semibold text-primary/80 mb-2">{item.modern}</h4>
                    <p className="text-sm text-muted leading-relaxed">{item.current}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Curated Highlights ────────────────────────────────

function CuratedHighlights() {
  const { highlights, loading } = useResearchHighlights()
  const sectionRef = useRef(null)

  useEffect(() => {
    if (loading || !sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.highlight-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [loading])

  if (loading) return null

  return (
    <section id="highlights" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">Curated Collection</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary tracking-tight">Research Highlights</h2>
          <p className="font-serif italic text-lg text-muted mt-3">Landmark studies that shaped psychological science — edit these in research-highlights.json</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((h, i) => (
            <div key={h.id} className={`highlight-card bg-white rounded-2xl p-6 lift-on-hover shadow-sm border ${i % 2 === 0 ? 'border-accent/10' : 'border-accent-secondary/10'}`}>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] bg-accent/10 text-accent px-3 py-1 rounded-full font-medium">{h.year}</span>
                <a href={h.link} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/70 transition-colors">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              <h3 className="font-display text-lg font-semibold text-primary leading-snug mb-2 line-clamp-2">{h.title}</h3>
              <p className="font-serif italic text-sm text-muted mb-3">{h.authors} — {h.journal}</p>
              <p className="text-sm text-muted/80 leading-relaxed mb-4 line-clamp-3">{h.summary}</p>
              <div className="flex flex-wrap gap-1.5">
                {h.tags.map(tag => (
                  <span key={tag} className="font-mono text-[9px] uppercase tracking-wider bg-primary/5 text-primary/50 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Psychology Branches ───────────────────────────────

function PsychologyBranches() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.branch-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        y: 40, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="branches" ref={sectionRef} className="relative py-24 sm:py-32 bg-deep">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">Disciplines</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary tracking-tight">Branches of Psychology</h2>
          <p className="font-serif italic text-lg text-muted mt-3">Six major areas shaping our understanding of human behaviour</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANCHES.map((branch, i) => {
            const Icon = branch.icon
            return (
              <div key={branch.name} className="branch-card bg-white rounded-2xl p-6 lift-on-hover shadow-sm border border-primary/5 group">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <h3 className="font-display text-lg font-semibold text-primary mb-2 group-hover:text-accent transition-colors duration-300">{branch.name}</h3>
                <p className="text-sm text-muted leading-relaxed mb-5">{branch.description}</p>
                <div className="pt-4 border-t border-primary/5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted mb-1">Research papers indexed</p>
                  <p className="font-display text-2xl font-bold text-accent">
                    <CountUp end={branch.count} suffix="+" />
                  </p>
                  <div className="mt-2 h-px w-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-transparent via-accent to-transparent"
                      style={{ animation: 'pillar-sweep 3s ease-in-out infinite' }} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ── About / Mission ───────────────────────────────────

function AboutMission() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.about-left', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        x: -40, opacity: 0, duration: 0.8, ease: 'power3.out',
      })
      gsap.from('.about-right', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        x: 40, opacity: 0, duration: 0.8, delay: 0.2, ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const stats = [
    { value: '9M+', label: 'Papers Indexed', icon: BookOpen },
    { value: '6', label: 'Major Branches', icon: Brain },
    { value: '1943–Present', label: 'Timeline Span', icon: Calendar },
  ]

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="about-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">About</p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary tracking-tight mb-6">agog</h2>
            <p className="font-serif italic text-xl text-muted leading-relaxed mb-6">
              A living portal connecting students, researchers, and curious minds with the full breadth of psychological science.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              agog connects foundational theories — from Maslow's hierarchy to Bandura's self-efficacy — with curated research highlights, giving you a clear view of how the field evolves.
            </p>
            <p className="text-muted leading-relaxed">
              Edit the curated highlights in <span className="font-mono text-accent text-sm">research-highlights.json</span> to feature the studies that matter most to your work.
            </p>
          </div>

          <div className="about-right flex flex-col gap-4">
            {stats.map(s => {
              const Icon = s.icon
              return (
                <div key={s.label} className="bg-white rounded-2xl p-6 flex items-center gap-5 shadow-sm border border-primary/5">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-primary">{s.value}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{s.label}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────

function Footer() {
  return (
    <footer className="relative py-16 bg-primary border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <p className="font-display text-xl font-bold text-accent mb-3">agog</p>
            <p className="text-sm text-white/50 leading-relaxed">
              Exploring the science of mind through foundational theories and curated research insights.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-4">Sections</p>
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map(l => (
                <a key={l.href} href={l.href} className="text-sm text-white/50 hover:text-white transition-colors">{l.label}</a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-4">Resources</p>
            <div className="flex flex-col gap-2">
              <a href="https://openalex.org" target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 hover:text-white transition-colors">OpenAlex</a>
              <a href="https://www.apa.org" target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 hover:text-white transition-colors">APA</a>
              <a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 hover:text-white transition-colors">Google Scholar</a>
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-4">Data</p>
            <p className="text-sm text-white/50 leading-relaxed">
              Research data provided by <a href="https://openalex.org" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/70 transition-colors">OpenAlex</a>, a free and open catalogue of the world's scholarly works.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-white/30">© 2026 agog. Data: OpenAlex (CC0).</p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
            <span className="font-mono text-[10px] text-white/30">Data feed paused</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ── App ───────────────────────────────────────────────

export default function App() {
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => clearTimeout(id)
  }, [])

  return (
    <div className="relative bg-background text-ink min-h-screen">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <ResearchFeed />
        <ResearchTimeline />
        <CuratedHighlights />
        <PsychologyBranches />
        <AboutMission />
      </main>
      <Footer />
    </div>
  )
}
