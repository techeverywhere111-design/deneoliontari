import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from '../router'
import { posts } from '../data/posts'
import {
  certificatesLicenses,
  experienceHighlights,
  integratedPillars,
  reachMarkets,
  studentStories,
} from '../data/homeContent'
import { socialLinks } from '../data/content'
import { HomeHeroScene, SceneArt } from '../components/Artwork'
import Icon from '../components/Icon'
import '../home-reference.css'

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

  const openChat = () => window.dispatchEvent(new Event('dlc:open-chat'))

  return (
    <div className={`home-ref ${heroReady ? 'is-ready' : ''}`}>
      <section className='home-ref-hero' ref={heroRef}>
        <div className='home-ref-hero-entrance'>
          <div className='home-ref-hero-scale' ref={heroScaleRef}>
            <div className='home-ref-hero-stage'>
              <div className='home-ref-hero-copy-layer' ref={heroCopyLayerRef}>
                <header className='home-ref-hero-copy'>
                  <span className='home-ref-hero-eyebrow'>Established in 2019</span>
                  <h1>Bridging talent with global academic, training &amp; career excellence.</h1>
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
        </div>
      </section>

      <section className='home-ref-section home-ref-established' id='established' data-reveal data-home-motion='up'>
        <div className='home-ref-container'>
          <div className='home-ref-section-head'>
            <span className='home-ref-kicker'>Who We Are</span>
            <h2 className='home-ref-section-title'>Established in 2019</h2>
            <p>Deneo Liontari Consult Ltd was established in 2019 to make international education, professional development, and global career pathways clearer, more structured, and compliant.</p>
          </div>

          <div className='home-ref-story-grid'>
            <div className='home-ref-story-images'>
              <div className='home-ref-story-row'>
                <div className='home-ref-story-tile home-ref-story-tile--left' data-reveal data-home-motion='left'>
                  <SceneArt variant='advising' tone='blue' />
                </div>
                <div className='home-ref-story-tile' data-reveal data-home-motion='right'>
                  <SceneArt variant='world' tone='sky' />
                </div>
              </div>
              <div className='home-ref-story-tile home-ref-story-tile--wide' data-reveal data-home-motion='up'>
                <SceneArt variant='campus' tone='blue' />
              </div>
            </div>

            <div className='home-ref-story-copy' data-reveal data-home-motion='up' style={{ '--reveal-delay': '180ms' }}>
              <span>Bridging Talent with Global Academic, Training &amp; Career Excellence</span>
              <p>
                Since 2019, we have connected students, graduates, legal practitioners, and working professionals with accredited universities, structured training programmes, and global career opportunities.<br />
                Operating at the intersection of international higher education advisory, continuous professional development, global employability, and cross-border regulatory compliance, we simplify complex academic and career transitions.<br />
                Our work brings together six integrated pillars, spanning admissions, professional qualifications, training, internships, employment mobility, and multi-jurisdiction advisory.
              </p>
              <ul className='home-ref-check-list'>
                <li><Icon name='check-circle' size={19} /> Quality-over-quantity advisory</li>
                <li><Icon name='check-circle' size={19} /> Compliance-first candidate screening</li>
                <li><Icon name='check-circle' size={19} /> Tailored end-to-end mentorship</li>
              </ul>
              <Link to='/about' className='home-ref-text-button'>
                About Us <Icon name='arrow-up-right' size={16} />
              </Link>
            </div>
          </div>

          <div className='home-ref-facts' data-reveal data-home-motion='up'>
            <div><strong>2019</strong><span>Year established</span></div>
            <div><strong>7+</strong><span>Years of pathways</span></div>
            <div><strong>4</strong><span>Core destination markets</span></div>
            <div><strong>6</strong><span>Integrated pillars</span></div>
          </div>
        </div>
      </section>

      <section className='home-ref-section home-ref-band' id='reach' data-reveal data-home-motion='up'>
        <div className='home-ref-container'>
          <div className='home-ref-section-head'>
            <span className='home-ref-kicker'>Where We Work</span>
            <h2 className='home-ref-section-title'>Our Reach</h2>
            <p>Our core destination markets are the United Kingdom, United States, Canada, and China, supported by international employer, recruitment, and institutional networks in other global hubs.</p>
          </div>
          <div className='home-ref-reach-grid'>
            {reachMarkets.map((market, index) => (
              <article className='home-ref-reach-card' key={market.code} data-reveal data-home-motion='up' style={{ '--reveal-delay': `${index * 100}ms` }}>
                <span className='home-ref-country-code'>{market.code}</span>
                <h3>{market.name}</h3>
                <p>{market.text}</p>
              </article>
            ))}
          </div>
          <div className='home-ref-reach-note' data-reveal data-home-motion='up'>
            <span><Icon name='globe' size={26} /></span>
            <p><strong>Beyond our four core markets</strong> — We also support multi-jurisdiction advisory, international internships, professional pathways, and ethical cross-border employment opportunities across leading education and economic hubs worldwide.</p>
          </div>
        </div>
      </section>

      <section className='home-ref-section home-ref-pillars' id='pillars' data-reveal data-home-motion='up'>
        <div className='home-ref-container'>
          <div className='home-ref-section-head'>
            <span className='home-ref-kicker'>What We Do</span>
            <h2 className='home-ref-section-title'>Six Integrated Pillars</h2>
            <p>Specialised insight into academic standards, employer expectations, and immigration frameworks across multiple jurisdictions.</p>
          </div>
          <div className='home-ref-pillars-grid'>
            {integratedPillars.map((pillar, index) => (
              <article className='home-ref-pillar-card' key={pillar.title} data-reveal data-home-motion='up' style={{ '--reveal-delay': `${index * 80}ms` }}>
                <div className='home-ref-pillar-top'>
                  <span className='home-ref-card-icon'><Icon name={pillar.icon} size={27} /></span>
                  <span className='home-ref-card-number'>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='home-ref-section home-ref-band' id='client-experience' data-reveal data-home-motion='up'>
        <div className='home-ref-container'>
          <div className='home-ref-section-head'>
            <span className='home-ref-kicker'>How We Work With You</span>
            <h2 className='home-ref-section-title'>Our Client Experience</h2>
            <p>A quality-over-quantity, compliance-first experience tailored to the strict vetting standards of universities, training boards, and employers.</p>
          </div>
          <div className='home-ref-experience-grid'>
            {experienceHighlights.map((highlight, index) => (
              <article className='home-ref-experience-card' key={highlight.title} data-reveal data-home-motion='up' style={{ '--reveal-delay': `${index * 120}ms` }}>
                <span className='home-ref-card-icon'><Icon name={highlight.icon} size={27} /></span>
                <h3>{highlight.title}</h3>
                <p>{highlight.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='home-ref-section home-ref-booking-chat' id='booking-chat' data-reveal data-home-motion='up'>
        <div className='home-ref-container'>
          <div className='home-ref-section-head'>
            <span className='home-ref-kicker'>Let&apos;s Talk</span>
            <h2 className='home-ref-section-title'>Our Booking &amp; Chat</h2>
            <p>Choose a structured consultation or start with a quick conversation about your academic, training, or global career goals.</p>
          </div>
          <div className='home-ref-booking-grid'>
            <article className='home-ref-booking-card' data-reveal data-home-motion='left'>
              <span className='home-ref-card-icon'><Icon name='calendar' size={28} /></span>
              <span className='home-ref-mini-label'>Book a Consultation</span>
              <h3>Plan your next step with a dedicated adviser.</h3>
              <p>Select a practice focus, consultation format, preferred date, and time, and tell us what you would like to achieve.</p>
              <ul className='home-ref-check-list'>
                <li><Icon name='check-circle' size={18} /> Virtual, phone, or in-person options</li>
                <li><Icon name='check-circle' size={18} /> Clear, tailored pathway guidance</li>
              </ul>
              <Link to='/book-consultation' className='home-ref-button home-ref-button--primary'>Book Now <Icon name='arrow-up-right' size={16} /></Link>
            </article>

            <article className='home-ref-booking-card' data-reveal data-home-motion='right'>
              <span className='home-ref-card-icon'><Icon name='message' size={28} /></span>
              <span className='home-ref-mini-label'>Quick Chat &amp; Social</span>
              <h3>Start with a simple conversation.</h3>
              <p>Open our quick-help panel for booking and contact shortcuts, or message DLC Scholars directly on Instagram.</p>
              <div className='home-ref-booking-actions'>
                <button type='button' className='home-ref-button home-ref-button--primary' onClick={openChat}>
                  Open Chat <Icon name='message' size={16} />
                </button>
                <a href={socialLinks.instagram} target='_blank' rel='noreferrer' className='home-ref-button home-ref-button--outline'>
                  Instagram <Icon name='arrow-up-right' size={16} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className='home-ref-section home-ref-band' id='student-stories' data-reveal data-home-motion='up'>
        <div className='home-ref-container'>
          <div className='home-ref-section-head'>
            <span className='home-ref-kicker'>Student Journeys</span>
            <h2 className='home-ref-section-title'>Student Stories &amp; Testimonials</h2>
            <p>Real student experiences, paired with their approved photographs and words.</p>
          </div>
          <div className='home-ref-stories-grid'>
            {studentStories.map((story, index) => (
              <article className='home-ref-student-card' key={`student-${index + 1}`} data-reveal data-home-motion='up' style={{ '--reveal-delay': `${index * 100}ms` }}>
                <div className='home-ref-student-photo'>
                  {story.image ? (
                    <img src={story.image} alt={story.name || `DLC student ${index + 1}`} />
                  ) : (
                    <div className='home-ref-photo-placeholder'><span><Icon name='user' size={32} /></span><small>Student photo</small></div>
                  )}
                </div>
                <div className='home-ref-student-body'>
                  <span className='home-ref-quote-mark'><Icon name='quote' size={26} /></span>
                  {story.quote ? <blockquote>&ldquo;{story.quote}&rdquo;</blockquote> : <p className='home-ref-pending-copy'>Approved student testimonial will be placed here.</p>}
                  <h3>{story.name || `Student Story ${String(index + 1).padStart(2, '0')}`}</h3>
                  <p className='home-ref-student-pathway'>{story.pathway || 'Programme / destination details'}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='home-ref-section home-ref-certificates' id='certificates' data-reveal data-home-motion='up'>
        <div className='home-ref-container'>
          <div className='home-ref-section-head'>
            <span className='home-ref-kicker'>Corporate &amp; Professional Standing</span>
            <h2 className='home-ref-section-title'>Certificates &amp; Licences</h2>
            <p>Official certificates and licences held by Deneo Liontari Consult Ltd, with supporting documents available for viewing.</p>
          </div>
          <div className={`home-ref-cert-grid ${certificatesLicenses.length === 1 ? 'home-ref-cert-grid--single' : ''}`}>
            {certificatesLicenses.map((item, index) => {
              const documentUrl = item.file || item.image
              return (
                <article className={`home-ref-cert-card ${documentUrl ? '' : 'is-placeholder'}`} key={`cert-${index + 1}`} data-reveal data-home-motion='up' style={{ '--reveal-delay': `${index * 80}ms` }}>
                  <div className='home-ref-cert-preview'>
                    {item.image ? (
                      <img src={item.image} alt={item.title || `Certificate ${index + 1}`} />
                    ) : item.file && item.file.toLowerCase().endsWith('.pdf') ? (
                      <iframe
                        src={`${item.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                        title={item.title || `Certificate ${index + 1}`}
                        loading='lazy'
                      />
                    ) : (
                      <Icon name='document' size={38} />
                    )}
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{item.title || `Certificate / Licence ${String(index + 1).padStart(2, '0')}`}</h3>
                  <p>{item.issuer || 'Official document details to be added.'}</p>
                  {documentUrl ? (
                    <a href={documentUrl} target='_blank' rel='noreferrer' className='home-ref-cert-link'>View Document <Icon name='arrow-up-right' size={15} /></a>
                  ) : (
                    <span className='home-ref-cert-status'>Document slot ready</span>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className='home-ref-section home-ref-news home-ref-blog' id='latest-news' data-reveal data-home-motion='up'>
        <div className='home-ref-container home-ref-blog-inner'>
          <div className='home-ref-section-head'>
            <span className='home-ref-kicker'>DLC Insights</span>
            <h2 className='home-ref-section-title'>Latest News &amp; Articles</h2>
            <p>Updates, guidance, and practical insights on international admissions, professional training, and global careers.</p>
          </div>

          <div className={`home-ref-blog-grid ${featuredPosts.length === 1 ? 'home-ref-blog-grid--single' : ''}`}>
            {featuredPosts.map((post, index) => (
              <article
                className='home-ref-blog-card'
                key={post.slug}
                data-reveal
                data-home-motion='up'
                style={{ '--reveal-delay': `${index * 150}ms` }}
              >
                <Link to={`/blog/${post.slug}`} className='home-ref-blog-visual' aria-label={post.title}>
                  <SceneArt variant={post.art} tone={post.tone === 'gold' ? 'blue' : post.tone} />
                  <span>{post.category}</span>
                </Link>
                <div className='home-ref-blog-body'>
                  <p className='home-ref-blog-meta'>{post.date} &middot; {post.readTime}</p>
                  <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
                  <p className='home-ref-blog-excerpt'>{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className='home-ref-blog-link'>Read Article <Icon name='arrow-right' size={17} /></Link>
                </div>
              </article>
            ))}
          </div>

          <div className='home-ref-news-more'>
            <Link to='/blog' className='home-ref-button home-ref-button--outline'>View All News &amp; Articles <Icon name='arrow-right' size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  )
}
