import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from '../router'
import { testimonials } from '../data/siteData'
import { posts } from '../data/posts'
import { HomeHeroScene, PortraitArt, SceneArt } from '../components/Artwork'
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

  return (
    <div className={`home-ref ${heroReady ? 'is-ready' : ''}`}>
      <section className='home-ref-hero' ref={heroRef}>
        <div className='home-ref-hero-entrance'>
          <div className='home-ref-hero-scale' ref={heroScaleRef}>
            <div className='home-ref-hero-stage'>
              <div className='home-ref-hero-copy-layer' ref={heroCopyLayerRef}>
                <header className='home-ref-hero-copy'>
                  <h1>Lorem ipsum dolor sit, amet consectetur adipiscing elit sed do.</h1>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla.</p>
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
            <blockquote>&quot;Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.&quot;</blockquote>
            <cite>- Lorem Ipsum</cite>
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
              <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</span>
              <p>
                Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur.<br />
                Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.<br />
                Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.<br />
                Integer posuere erat a ante venenatis dapibus posuere velit aliquet.<br />
                Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh.<br />
                Nullam quis risus eget urna mollis ornare vel eu leo.<br />
                Etiam porta sem malesuada magna mollis euismod.<br />
                Maecenas sed diam eget risus varius blandit sit amet non magna.<br />
                Curabitur blandit tempus porttitor. Aenean eu leo quam pellentesque ornare sem lacinia.<br />
                <br />
                <b>Lorem ipsum dolor sit amet.</b>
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
            <span className='home-ref-section-title'>Dolor Sit Amet</span>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</p>
          </div>

          <div className='home-ref-testimonial-grid'>
            {testimonials.map((testimonial, index) => (
              <article
                className='home-ref-testimonial-card'
                key={testimonial.name}
                data-reveal
                data-home-motion='up'
                style={{ '--reveal-delay': `${index * 200}ms` }}
              >
                <span className='home-ref-card-dot home-ref-card-dot--top' />
                <span className='home-ref-card-dot home-ref-card-dot--bottom' />
                <span className='home-ref-testimonial-quote'><Icon name='quote' size={30} /></span>
                <div className='home-ref-testimonial-person'>
                  <div className='home-ref-testimonial-avatar'>
                    <PortraitArt variant={testimonial.variant} name={testimonial.name} />
                  </div>
                  <div>
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
                <p className='home-ref-testimonial-review'>{testimonial.quote}</p>
                <div className='home-ref-testimonial-stars' aria-label={index === 1 ? '4.5 out of 5 stars' : '5 out of 5 stars'}>
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Icon key={star} name='star' size={16} className={index === 1 && star === 4 ? 'is-half' : ''} />
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className='home-ref-cta' data-reveal data-home-motion='up' style={{ '--reveal-delay': '600ms' }}>
            <span className='home-ref-section-title'>Lorem ipsum dolor sit amet?</span>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.</p>
            <Link to='/book-consultation' className='home-ref-button home-ref-button--primary home-ref-button--compact'>Work With Us</Link>
          </div>
        </div>
      </section>

      <section className='home-ref-blog' data-reveal data-home-motion='right-wide'>
        <div className='home-ref-blog-inner'>
          <span className='home-ref-blog-dot' data-reveal data-home-motion='scale' />
          <p className='home-ref-blog-kicker' data-reveal data-home-motion='up' style={{ '--reveal-delay': '200ms' }}>Lorem ipsum dolor</p>
          <div className='home-ref-blog-title home-ref-blog-title--main' data-reveal data-home-motion='down' style={{ '--reveal-delay': '400ms' }}>
            <span className='home-ref-section-title'>Lorem Ipsum <em>Dolor Sit</em></span>
          </div>
          <div className='home-ref-blog-title home-ref-blog-title--last' data-reveal data-home-motion='down' style={{ '--reveal-delay': '600ms' }}>
            <span className='home-ref-section-title'>Consectetur <em>Adipiscing</em></span>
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
