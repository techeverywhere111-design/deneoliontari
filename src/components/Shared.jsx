import { useEffect } from 'react'
import { Link } from '../router'
import { BrandMark } from './BrandLogo'
import Icon from './Icon'

export function RevealObserver({ pathname }) {
  useEffect(() => {
    const items = [...document.querySelectorAll('[data-reveal]')]
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }
    items.forEach((item) => item.classList.remove('is-visible'))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -20px' },
    )
    items.forEach((item) => observer.observe(item))

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return
          if (node.matches('[data-reveal]:not(.is-visible)')) observer.observe(node)
          node.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((child) => observer.observe(child))
        })
      })
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [pathname])

  return null
}

export function SectionHeading({ eyebrow, title, text, align = 'left', light = false, className = '' }) {
  return (
    <div className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''} ${className}`} data-reveal>
      {eyebrow && <span className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function PageHero({ eyebrow, title, intro, crumbs = [], tone = 'navy' }) {
  return (
    <section className={`page-hero page-hero--${tone}`}>
      <div className='page-hero-pattern' />
      <div className='page-hero-orbit page-hero-orbit--one' />
      <div className='page-hero-orbit page-hero-orbit--two' />
      <div className='page-hero-watermark'><BrandMark /></div>
      <div className='container page-hero-inner'>
        {crumbs.length > 0 && (
          <nav className='breadcrumbs' aria-label='Breadcrumb'>
            <Link to='/'>Home</Link>
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`}>
                <Icon name='chevron-right' size={13} />
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span aria-current='page'>{crumb.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className='eyebrow eyebrow--light'>{eyebrow}</span>}
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  )
}

export function CtaBand({
  eyebrow = 'Start the conversation',
  title = 'Ready to transform your future?',
  text = 'To empower students, graduates, and professionals with transparent, compliance-driven advisory, tailored institutional and workplace pathways across the UK, US, Canada, China, and beyond, and end-to-end mentorship that unlock borderless career opportunities.',
  primaryLabel = 'Work With Us',
  primaryTo = '/book-consultation',
  secondaryLabel,
  secondaryTo,
}) {
  return (
    <section className='section cta-section'>
      <div className='container'>
        <div className='cta-band' data-reveal>
          <div className='cta-orb cta-orb--one' />
          <div className='cta-orb cta-orb--two' />
          <div className='cta-mark'><BrandMark /></div>
          <div className='cta-band-copy'>
            <span className='eyebrow eyebrow--light'>{eyebrow}</span>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className='cta-band-actions'>
            <Link to={primaryTo} className='btn btn-gold btn-lg'>{primaryLabel} <Icon name='arrow-up-right' size={18} /></Link>
            {secondaryLabel && <Link to={secondaryTo} className='btn btn-outline-light'>{secondaryLabel}</Link>}
          </div>
        </div>
      </div>
    </section>
  )
}

export function TrustStrip() {
  return (
    <div className='trust-strip' data-reveal>
      <div><strong>2019</strong><span>Established</span></div>
      <span className='trust-divider' />
      <div><strong>7+</strong><span>Years of global pathways</span></div>
      <span className='trust-divider' />
      <div><strong>6</strong><span>Integrated service pillars</span></div>
      <span className='trust-divider' />
      <div><strong>4</strong><span>Core destination markets</span></div>
    </div>
  )
}
