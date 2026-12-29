import { useEffect, useState } from 'react'
import { Link } from '../router'
import { useRouter } from '../router-utils'
import { consentCopy, footerServiceLinks, navItems } from '../data/content'
import { services } from '../data/siteData'
import { BrandLogo, BrandMark } from './BrandLogo'
import { HomeFooter, HomeHeader } from './HomeChrome'
import CookieConsent from './CookieConsent'
import Icon from './Icon'

export function Header() {
  const { pathname } = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [focusOpen, setFocusOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setFocusOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const isActive = (item) => item.to === '/' ? pathname === '/' : pathname === item.to || pathname.startsWith(`${item.to}/`)

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className='header-accent' />
      <div className='container header-inner'>
        <BrandLogo compact />
        <nav className='desktop-nav' aria-label='Primary navigation'>
          <ul>
            {navItems.map((item) => (
              <li key={item.to} className={`${item.dropdown ? 'nav-dropdown-wrap' : ''} ${focusOpen ? 'is-open' : ''}`}>
                <Link to={item.to} className={isActive(item) ? 'is-active' : ''} onClick={() => setFocusOpen(false)}>{item.label}</Link>
                {item.dropdown && (
                  <button type='button' className='dropdown-toggle' aria-label='Toggle practice focus menu' aria-expanded={focusOpen} onClick={() => setFocusOpen((value) => !value)}>
                    <Icon name='chevron-down' size={14} />
                  </button>
                )}
                {item.dropdown && (
                  <div className='nav-dropdown'>
                    <div className='nav-dropdown-head'>
                      <span>Practice Focus</span>
                      <Link to='/focus' onClick={() => setFocusOpen(false)}>View all services <Icon name='arrow-right' size={14} /></Link>
                    </div>
                    <div className='nav-dropdown-grid'>
                      {services.slice(0, 6).map((service) => (
                        <Link key={service.slug} to={`/focus/${service.slug}`} className='nav-dropdown-link' onClick={() => setFocusOpen(false)}>
                          <span className='nav-dropdown-icon'><Icon name={service.icon} size={18} /></span>
                          <span><strong>{service.title}</strong><small>Lorem ipsum dolor sit amet</small></span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className='header-actions'>
          <Link to='/book-consultation' className='btn btn-primary btn-header'>Book Consultation <Icon name='arrow-up-right' size={16} /></Link>
          <button type='button' className='menu-toggle' aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
            <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className='mobile-menu-panel'>
          <div className='mobile-menu-head'>
            <span>Menu</span>
            <button type='button' onClick={() => setMenuOpen(false)} aria-label='Close menu'><Icon name='close' size={22} /></button>
          </div>
          <nav aria-label='Mobile navigation'>
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className={isActive(item) ? 'is-active' : ''} onClick={() => setMenuOpen(false)}>{item.label}<Icon name='arrow-up-right' size={18} /></Link>
            ))}
            <Link to='/contact' className={pathname === '/contact' ? 'is-active' : ''} onClick={() => setMenuOpen(false)}>Contact Us<Icon name='arrow-up-right' size={18} /></Link>
          </nav>
          <div className='mobile-menu-services'>
            <span className='mobile-label'>Practice Focus</span>
            {services.slice(0, 5).map((service) => <Link key={service.slug} to={`/focus/${service.slug}`} onClick={() => setMenuOpen(false)}>{service.title}</Link>)}
          </div>
          <Link to='/book-consultation' className='btn btn-gold btn-block' onClick={() => setMenuOpen(false)}>Book Consultation <Icon name='calendar' size={17} /></Link>
        </div>
        <button type='button' className='mobile-menu-backdrop' aria-label='Close menu' onClick={() => setMenuOpen(false)} />
      </div>
    </>
  )
}

export function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event) => {
    event.preventDefault()
    setSubscribed(true)
    event.currentTarget.reset()
  }

  return (
    <footer className='site-footer'>
      <div className='footer-glow footer-glow--one' />
      <div className='footer-glow footer-glow--two' />
      <div className='container footer-top'>
        <div className='footer-cta-copy'>
          <span className='eyebrow eyebrow--light'>Deneo Liontari Consult</span>
          <h2>Let&apos;s work together</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.</p>
        </div>
        <div className='footer-contact-block'>
          <span>Let&apos;s talk</span>
          <a href='mailto:hello@dlc.example'>hello@dlc.example <Icon name='arrow-up-right' size={20} /></a>
          <div className='social-row'>
            <a href='#facebook' aria-label='Facebook'><Icon name='facebook' size={18} /></a>
            <a href='#instagram' aria-label='Instagram'><Icon name='instagram' size={18} /></a>
            <a href='#linkedin' aria-label='LinkedIn'><Icon name='linkedin' size={18} /></a>
            <a href='#x' aria-label='X'><Icon name='x' size={17} /></a>
          </div>
        </div>
      </div>

      <div className='container footer-grid'>
        <div className='footer-brand'>
          <BrandLogo light />
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla sed posuere.</p>
          <div className='footer-cert'>
            <span><Icon name='check-circle' size={18} /> Lorem ipsum certified</span>
            <span><Icon name='globe' size={18} /> Global advisory network</span>
          </div>
        </div>
        <div className='footer-column'>
          <h3>Quick Links</h3>
          <Link to='/'>Home</Link>
          <Link to='/about'>About Us</Link>
          <Link to='/focus'>Practice Focus</Link>
          <Link to='/people'>People</Link>
          <Link to='/blog'>Blog</Link>
          <Link to='/contact'>Contact Us</Link>
        </div>
        <div className='footer-column footer-column--services'>
          <h3>Practice Focus</h3>
          {footerServiceLinks.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
        </div>
        <div className='footer-column footer-column--contact'>
          <h3>Contact</h3>
          <p><Icon name='pin' size={17} /><span>123 Lorem Street,<br />Ipsum District, Lagos</span></p>
          <p><Icon name='phone' size={17} /><a href='tel:+00000000000'>+000 (000) 000 0000</a></p>
          <p><Icon name='clock' size={17} /><span>Mon - Fri: 9:00 - 17:00</span></p>
          <Link to='/book-consultation' className='footer-book-link'>Book a consultation <Icon name='arrow-right' size={16} /></Link>
        </div>
        <div className='footer-column footer-newsletter'>
          <h3>Newsletter</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
          <form onSubmit={handleSubscribe}>
            <label className='sr-only' htmlFor='footer-email'>Email address</label>
            <div className='newsletter-field'>
              <input id='footer-email' type='email' placeholder='Enter your email' required />
              <button type='submit' aria-label='Subscribe'><Icon name='send' size={18} /></button>
            </div>
            <div className='footer-newsletter-consent'>
              <label><input name='privacyConsent' type='checkbox' required /><span>{consentCopy.required}</span></label>
              <label><input name='updatesConsent' type='checkbox' /><span>{consentCopy.optional}</span></label>
            </div>
            {subscribed && <span className='newsletter-success'><Icon name='check-circle' size={15} /> Thank you for subscribing.</span>}
          </form>
          <small>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</small>
        </div>
      </div>

      <div className='container footer-bottom'>
        <span>© 2026 Deneo Liontari Consult Ltd. All rights reserved.</span>
        <div>
          <Link to='/privacy-policy'>Privacy Policy</Link>
          <Link to='/cookie-policy'>Cookie Policy</Link>
          <Link to='/terms-n-conditions'>Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  )
}

function FloatingChat() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const showChat = () => setOpen(true)
    window.addEventListener('dlc:open-chat', showChat)
    return () => window.removeEventListener('dlc:open-chat', showChat)
  }, [])

  return (
    <div className={`floating-chat ${open ? 'is-open' : ''}`}>
      {open && (
        <div className='chat-panel'>
          <div className='chat-panel-head'>
            <div className='chat-avatar'><BrandMark /></div>
            <div><strong>DLC Support</strong><span>Booking &amp; contact options</span></div>
            <button type='button' onClick={() => setOpen(false)} aria-label='Close chat'><Icon name='close' size={18} /></button>
          </div>
          <div className='chat-panel-body'>
            <div className='chat-bubble'>Hello! How would you like to connect with Deneo Liontari Consult?</div>
            <Link to='/book-consultation' className='chat-option' onClick={() => setOpen(false)}><Icon name='calendar' size={17} /><span><strong>Book a Consultation</strong><small>Choose your goals and preferred time</small></span><Icon name='chevron-right' size={16} /></Link>
            <Link to='/contact' className='chat-option' onClick={() => setOpen(false)}><Icon name='message' size={17} /><span><strong>Send a Message</strong><small>Contact our advisory team</small></span><Icon name='chevron-right' size={16} /></Link>
          </div>
        </div>
      )}
      <button type='button' className='chat-launcher' onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close support chat' : 'Open support chat'} aria-expanded={open}>
        <Icon name={open ? 'close' : 'message'} size={24} />
        {!open && <span className='chat-ping' />}
      </button>
    </div>
  )
}

export default function Layout({ children }) {
  const { pathname } = useRouter()
  const isHome = pathname === '/'

  return (
    <div className={`site-shell ${isHome ? 'site-shell--home-ref' : ''}`}>
      {/* {isHome ? <HomeHeader /> : <Header />} */}
      <HomeHeader/>
      <main id='main-content' className={isHome ? 'home-ref-main' : undefined}>{children}</main>
      {/* {isHome ? <HomeFooter /> : <Footer />} */}
      {<HomeFooter />}
      {/* {!isHome && <FloatingChat />} */}
      {<FloatingChat />}
      <CookieConsent />
    </div>
  )
}
