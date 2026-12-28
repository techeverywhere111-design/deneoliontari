import { useEffect, useState } from 'react'
import { Link } from '../router'
import { consentCopy, footerServiceLinks } from '../data/content'
import { BrandMark } from './BrandLogo'
import Icon from './Icon'
import { useRouter } from '../router-utils'

const homeNav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Practice Focus', to: '/focus' },
  { label: 'People', to: '/people' },
  { label: 'Resources', to: '/blog' },
]

function HomeBrand() {
  return (
    <Link to='/' className='home-ref-brand' aria-label='Deneo Liontari Consult home'>
      <BrandMark />
      <span className='home-ref-brand-copy'>
        <span>Deneo Liontari Consult</span>
        <small>Ltd</small>
      </span>
    </Link>
  )
}

export function HomeHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useRouter()
  const isActive = (item) => item.to === '/' ? pathname === '/' : pathname === item.to || pathname.startsWith(`${item.to}/`)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`home-ref-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className='home-ref-header-inner'>
          <HomeBrand />
          <div className='home-ref-nav-wrap'>
            <nav className='home-ref-nav' aria-label='Primary navigation'>
              {homeNav.map((item) => (
                <Link key={item.to} to={item.to} 
                
              className={isActive(item) ? 'is-active' : ''}
                >
                  {item.label}
                  <i />
                  <i />
                </Link>
              ))}
            </nav>
            <Link to='/book-consultation' className='home-ref-nav-cta'>Book a Consultation</Link>
            <button
              type='button'
              className={`home-ref-menu-button ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`home-ref-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <button type='button' className='home-ref-drawer-backdrop' aria-label='Close menu' tabIndex={menuOpen ? 0 : -1} onClick={closeMenu} />
        <nav className='home-ref-drawer-panel' aria-label='Mobile navigation'>
          {homeNav.map((item, index) => (
            <Link
              key={item.to}
              to={item.to}
              className={isActive(item) ? 'is-active' : ''}
              style={{ '--drawer-index': index }}
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link to='/book-consultation' className='home-ref-drawer-cta' style={{ '--drawer-index': homeNav.length }} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>
            Book a Consultation <Icon name='arrow-up-right' size={22} />
          </Link>
        </nav>
      </div>
    </>
  )
}

export function HomeFooter() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event) => {
    event.preventDefault()
    setSubscribed(true)
    event.currentTarget.reset()
  }

  return (
    <footer className='home-ref-footer'>
      <div className='home-ref-footer-inner'>
        <div className='home-ref-footer-top'>
          <HomeBrand />
          <div className='home-ref-social'>
            <span>Join our social media channels</span>
            <div>
              <a href='#x' aria-label='X'><Icon name='x' size={20} /></a>
              <a href='#facebook' aria-label='Facebook'><Icon name='facebook' size={20} /></a>
              <a href='#linkedin' aria-label='LinkedIn'><Icon name='linkedin' size={22} /></a>
              <a href='#instagram' aria-label='Instagram'><Icon name='instagram' size={20} /></a>
            </div>
          </div>
        </div>

        <div className='home-ref-footer-main'>
          <div className='home-ref-footer-contact'>
            <span>Let&apos;s work together</span>
            <a href='mailto:hello@dlc.example'>hello@dlc.example</a>
          </div>

          <div className='home-ref-footer-columns'>
            <div className='home-ref-footer-links'>
              <Link to='/'>Home</Link>
              <Link to='/about'>About</Link>
              <Link to='/focus'>Practice Focus</Link>
              <Link to='/people'>People</Link>
              <Link to='/blog'>Blog</Link>
              <Link to='/book-consultation'>Book Consultation</Link>
            </div>
            <div className='home-ref-footer-services'>
              {footerServiceLinks.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
            </div>
          </div>
        </div>

        <div className='home-ref-newsletter-wrap'>
          <form className='home-ref-newsletter-form' onSubmit={handleSubscribe}>
            <div className='home-ref-newsletter'>
              <label className='sr-only' htmlFor='home-ref-email'>Email address</label>
              <input id='home-ref-email' type='email' placeholder='Enter email to subscribe' required />
              <button type='submit'>Subscribe</button>
            </div>
            <div className='home-ref-newsletter-consent'>
              <label><input name='privacyConsent' type='checkbox' required /><span>{consentCopy.required}</span></label>
              <label><input name='updatesConsent' type='checkbox' /><span>{consentCopy.optional}</span></label>
            </div>
          </form>
          {subscribed && <span className='home-ref-newsletter-success'><Icon name='check-circle' size={15} /> Thank you for subscribing.</span>}
        </div>

        <div className='home-ref-footer-bottom'>
          <Link to='/privacy-policy'>Privacy Policy</Link>
          <i />
          <Link to='/cookie-policy'>Cookie Policy</Link>
          <i />
          <Link to='/terms-n-conditions'>Terms &amp; Conditions</Link>
          <i />
          <button type='button' className='home-ref-footer-link-button' onClick={() => window.dispatchEvent(new Event('dlc:open-cookie-preferences'))}>Cookie Settings</button>
          <i />
          <span>© 2026 Deneo Liontari Consult Ltd. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
