import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from '../router'
import { posts } from '../data/posts'
import { HomeHeroScene, SceneArt } from '../components/Artwork'
import Icon from '../components/Icon'
import '../home-reference.css'

const approachHighlights = [
  {
    icon: 'shield',
    title: 'Rigorous Pre-Screening',
    text: 'Every candidate undergoes a thorough academic, skills, financial, and credibility audit before an application or employer referral is submitted—protecting both the candidate and our partner institutions.',
  },
  {
    icon: 'target',
    title: 'Transparent Guidance',
    text: 'We provide clear, realistic breakdowns of tuition structures, training outcomes, regulatory exemptions, employment compliance rules, and international timelines with zero hidden surprises.',
  },
  {
    icon: 'route',
    title: 'End-to-End Accountability',
    text: 'From programme selection and document verification through to career readiness and pre-departure preparation, we support our candidates at every stage.',
  },
]

export default function HomePage() {
  const featuredPosts = posts.slice(0, 3)
  const heroRef = useRef(null)
  const heroScaleRef = useRef(null)
  const heroCopyLayerRef = useRef(null)
  const heroVisualLayerRef = useRef(null)
  const [heroReady, setHeroReady] = useState(false)

  useLayoutEffect(() => {
    const root = heroRef.current
    if (!root) return undefined

    root.classList.add('is-measuring')
    const stage = root.querySelector('.home-ref-hero-stage')?.getBoundingClientRect()
    const copy = root.querySelector('.home-ref-hero-copy')?.getBoundingClientRect()

    if (stage && copy) {
      const shiftX = Math.round((stage.left + stage.width / 2) - (copy.left + copy.width / 2))
      const shiftY = Math.round((stage.top + stage.height / 2) - (copy.top + copy.height / 2))
      root.style.setProperty('--hero-shift-x', `${shiftX}px`)
      root.style.setProperty('--hero-shift-y', `${shiftY}px`)
    }
    root.classList.remove('is-measuring')
    void root.offsetWidth

    const readyTimer = window.setTimeout(() => setHeroReady(true), 90)

    return () => {
      window.clearTimeout(readyTimer)
    }
  }, [])

  useEffect(() => {
    if (!heroReady || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let frame = 0
    const updateParallax = () => {
      frame = 0
      const stage = heroRef.current?.querySelector('.home-ref-hero-stage')
      if (!stage) return
      const rect = stage.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (-rect.top) / Math.max(rect.height, 1) / 0.5))

      if (heroCopyLayerRef.current) {
        heroCopyLayerRef.current.style.opacity = String(1 - 0.7 * progress)
        heroCopyLayerRef.current.style.transform = `translate3d(${progress * 50}px, 0, 0)`
      }
      if (heroVisualLayerRef.current) {
        heroVisualLayerRef.current.style.opacity = String(1 - 0.7 * progress)
        heroVisualLayerRef.current.style.transform = `translate3d(${progress * -50}px, 0, 0)`
      }
      if (heroScaleRef.current) {
        heroScaleRef.current.style.transform = `scale(${1 - 0.05 * progress})`
      }
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax)
    }

    updateParallax()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [heroReady])

  return (
    <div className={`home-ref ${heroReady ? 'is-ready' : ''}`}>
      <section className='home-ref-hero' ref={heroRef}>
        <div className='home-ref-hero-entrance'>
          <div className='home-ref-hero-scale' ref={heroScaleRef}>
            <div className='home-ref-hero-stage'>
              <div className='home-ref-hero-copy-layer' ref={heroCopyLayerRef}>
                <header className='home-ref-hero-copy'>
                  <h1>Bridging talent with global academic, training & career excellence.</h1>
                  <p>Deneo Liontari Consult Ltd connects ambitious students, graduates, legal practitioners, and working professionals with accredited universities, structured training programmes, and global career opportunities across the UK, US, Canada, China, and key international markets.</p>
                  <div className='home-ref-hero-actions'>
                    <Link to='/book-consultation' className='home-ref-button home-ref-button--primary'>
                      Get Started <Icon name='arrow-up-right' size={16} />
                    </Link>
                    <Link to='/about' className='home-ref-button home-ref-button--outline'>Learn More</Link>
                  </div>
                </header>
              </div>
              <div className='home-ref-hero-visual-layer' ref={heroVisualLayerRef}>
                <div className='home-ref-hero-visual'>
                  <HomeHeroScene />
                </div>
              </div>
            </div>
          </div>

          <div className='home-ref-quote' data-reveal data-home-motion='quote'>
            <blockquote>&quot;To be West Africa’s most trusted gateway for global academic access, continuous professional development, dual qualification, and ethical international employment mobility across the world’s leading education and economic hubs.&quot;</blockquote>
            <cite>- Our Vision</cite>
          </div>
        </div>
      </section>

      <section className='home-ref-story' data-reveal data-home-motion='up'>
        <div className='home-ref-story-inner'>
          <div data-reveal data-home-motion='down'>
            <span className='home-ref-section-title'>Our Story</span>
          </div>

          <div className='home-ref-story-grid'>
            <div className='home-ref-story-images'>
              <div className='home-ref-story-row'>
                <div className='home-ref-story-tile home-ref-story-tile--left' data-reveal data-home-motion='left'>
                  <SceneArt variant='advising' tone='blue' />
                </div>
                <div className='home-ref-story-tile' data-reveal data-home-motion='right'>
                  <SceneArt variant='world' tone='gold' />
                </div>
              </div>
              <div className='home-ref-story-tile home-ref-story-tile--wide' data-reveal data-home-motion='up'>
                <SceneArt variant='campus' tone='navy' />
              </div>
            </div>

            <div className='home-ref-story-copy' data-reveal data-home-motion='up' style={{ '--reveal-delay': '180ms' }}>
              <span>Bridging Talent with Global Academic, Training & Career Excellence</span>
              <p>
                Established in 2019, we have spent over seven years connecting ambitious students, graduates, legal practitioners, and working professionals with accredited universities, structured training programmes, and global career opportunities.<br />
                Operating at the intersection of international higher education advisory, continuous professional development, global employability, and cross-border regulatory compliance, we simplify complex academic and career transitions.<br />
                Our six integrated pillars span UK, US, Canada, and China admissions, professional and dual-qualification pathways, executive and CPD training, global internships and apprenticeships, international employment placements, and multi-jurisdiction visa and institutional advisory.<br />
                <br />
                <b>Our mission: To empower students, graduates, and professionals with transparent, compliance-driven advisory, tailored institutional and workplace pathways across the UK, US, Canada, China, and beyond, and end-to-end mentorship that unlock borderless career opportunities.</b>
              </p>
              <Link to='/about' className='home-ref-text-button'>
                Read More <Icon name='arrow-up-right' size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className='home-ref-testimonials' data-reveal data-home-motion='left-wide'>
        <div className='home-ref-testimonials-inner'>
          <div className='home-ref-testimonials-heading' data-reveal data-home-motion='down'>
            <span className='home-ref-section-title'>How We Do It</span>
            <p>A quality-over-quantity, compliance-first methodology tailored to the strict vetting standards of universities, training boards, and employers in the UK, North America, Asia, and beyond.</p>
          </div>

          <div className='home-ref-testimonial-grid home-ref-approach-grid'>
            {approachHighlights.map((highlight, index) => (
              <article
                className='home-ref-testimonial-card'
                key={highlight.title}
                data-reveal
                data-home-motion='up'
                style={{ '--reveal-delay': `${index * 200}ms` }}
              >
                <span className='home-ref-card-dot home-ref-card-dot--top' />
                <span className='home-ref-card-dot home-ref-card-dot--bottom' />
                <span className='home-ref-testimonial-quote'><Icon name='quote' size={30} /></span>
                <div className='home-ref-testimonial-person'>
                  <div className='home-ref-testimonial-avatar'>
                    <Icon name={highlight.icon} size={25} />
                  </div>
                  <div>
                    <h4>{highlight.title}</h4>
                    <p>Compliance-first methodology</p>
                  </div>
                </div>
                <p className='home-ref-testimonial-review'>{highlight.text}</p>
              </article>
            ))}
          </div>

          <div className='home-ref-cta' data-reveal data-home-motion='up' style={{ '--reveal-delay': '600ms' }}>
            <span className='home-ref-section-title'>Ready to take the next step?</span>
            <p>Start with a conversation about your academic, training, or global career goals.</p>
            <Link to='/book-consultation' className='home-ref-button home-ref-button--primary home-ref-button--compact'>Work With Us</Link>
          </div>
        </div>
      </section>

      <section className='home-ref-blog' data-reveal data-home-motion='right-wide'>
        <div className='home-ref-blog-inner'>
          <span className='home-ref-blog-dot' data-reveal data-home-motion='scale' />
          <p className='home-ref-blog-kicker' data-reveal data-home-motion='up' style={{ '--reveal-delay': '200ms' }}>Global Pathways Journal</p>
          <div className='home-ref-blog-title home-ref-blog-title--main' data-reveal data-home-motion='down' style={{ '--reveal-delay': '400ms' }}>
            <span className='home-ref-section-title'>Global <em>Opportunities</em></span>
          </div>
          <div className='home-ref-blog-title home-ref-blog-title--last' data-reveal data-home-motion='down' style={{ '--reveal-delay': '600ms' }}>
            <span className='home-ref-section-title'>Admissions & <em>Career Insights</em></span>
          </div>

          <div className='home-ref-blog-grid'>
            {featuredPosts.map((post, index) => (
              <article
                className='home-ref-blog-card'
                key={post.slug}
                data-reveal
                data-home-motion='up'
                style={{ '--reveal-delay': `${index * 200}ms` }}
              >
                <Link to={`/blog/${post.slug}`} className='home-ref-blog-visual' aria-label={post.title}>
                  <SceneArt variant={post.art} tone={post.tone} />
                  <span>{post.category}</span>
                </Link>
                <div className='home-ref-blog-body'>
                  <p className='home-ref-blog-category'>{post.category}</p>
                  <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
                  <p className='home-ref-blog-excerpt'>{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className='home-ref-blog-link'>Read More <Icon name='arrow-right' size={17} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
