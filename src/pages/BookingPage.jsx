import { useState } from 'react'
import { services } from '../data/siteData'
import { consentCopy } from '../data/content'
import { SceneArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { PageHero } from '../components/Shared'

export default function BookingPage({ mode = 'booking' }) {
  const isContact = mode === 'contact'
  const [submitted, setSubmitted] = useState(false)
  const today = new Date().toISOString().split('T')[0]

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
    window.setTimeout(() => document.getElementById('booking-status')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 40)
  }

  return (
    <>
      <PageHero
        eyebrow={isContact ? 'Get In Touch' : 'Start Your Journey'}
        title={isContact ? 'Contact Us' : 'Book Consultation'}
        intro={isContact ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.' : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.'}
        crumbs={[{ label: isContact ? 'Contact Us' : 'Book Consultation' }]}
      />

      <section className='section booking-section'>
        <div className='container booking-grid'>
          <div className='booking-main'>
            {submitted && (
              <div className='booking-success' id='booking-status' role='status' data-reveal>
                <span><Icon name='check-circle' size={29} /></span>
                <div><strong>Lorem ipsum dolor sit amet.</strong><p>Consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</p></div>
                <button type='button' onClick={() => setSubmitted(false)}><Icon name='close' size={18} /></button>
              </div>
            )}
            <div className='booking-form-card' data-reveal>
              <div className='booking-form-head'>
                <span className='eyebrow'>Lorem Ipsum</span>
                <h2>{isContact ? 'Send Us a Message' : 'Tell Us About Your Goals'}</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.</p>
              </div>
              <form className='booking-form' onSubmit={handleSubmit}>
                <div className='form-row'>
                  <div className='form-field'><label htmlFor='booking-first'>First name <em>*</em></label><input id='booking-first' name='firstName' type='text' placeholder='Lorem ipsum' required /></div>
                  <div className='form-field'><label htmlFor='booking-last'>Last name <em>*</em></label><input id='booking-last' name='lastName' type='text' placeholder='Dolor sit' required /></div>
                </div>
                <div className='form-row'>
                  <div className='form-field'><label htmlFor='booking-email'>Email address <em>*</em></label><div className='input-with-icon'><Icon name='mail' size={17} /><input id='booking-email' name='email' type='email' placeholder='lorem@example.com' required /></div></div>
                  <div className='form-field'><label htmlFor='booking-phone'>Phone number</label><div className='input-with-icon'><Icon name='phone' size={17} /><input id='booking-phone' name='phone' type='tel' placeholder='+000 000 0000' /></div></div>
                </div>
                <div className='form-row'>
                  <div className='form-field'><label htmlFor='booking-service'>{isContact ? 'Subject' : 'Practice focus'} <em>*</em></label><div className='select-wrap'><select id='booking-service' name='service' defaultValue='' required><option value='' disabled>Lorem ipsum dolor sit</option>{services.map((service) => <option key={service.slug} value={service.slug}>{service.title}</option>)}<option value='other'>Other / Lorem Ipsum</option></select><Icon name='chevron-down' size={16} /></div></div>
                  <div className='form-field'><label htmlFor='booking-mode'>Consultation mode</label><div className='select-wrap'><select id='booking-mode' name='mode' defaultValue='video'><option value='video'>Virtual consultation</option><option value='phone'>Phone consultation</option><option value='office'>In-person consultation</option></select><Icon name='chevron-down' size={16} /></div></div>
                </div>
                {!isContact && (
                  <div className='form-row'>
                    <div className='form-field'><label htmlFor='booking-date'>Preferred date <em>*</em></label><div className='input-with-icon'><Icon name='calendar' size={17} /><input id='booking-date' name='date' type='date' min={today} required /></div></div>
                    <div className='form-field'><label htmlFor='booking-time'>Preferred time</label><div className='select-wrap'><select id='booking-time' name='time' defaultValue=''><option value='' disabled>Select a time</option><option value='09:00'>09:00 - 10:00</option><option value='11:00'>11:00 - 12:00</option><option value='14:00'>14:00 - 15:00</option><option value='16:00'>16:00 - 17:00</option></select><Icon name='chevron-down' size={16} /></div></div>
                  </div>
                )}
                <div className='form-field'><label htmlFor='booking-message'>How can we help? <em>*</em></label><textarea id='booking-message' name='message' rows='6' placeholder='Lorem ipsum dolor sit amet, consectetur adipiscing elit...' required /></div>
                <div className='form-consent-group'>
                  <div className='form-consent'><input id='booking-privacy-consent' name='privacyConsent' type='checkbox' required /><label htmlFor='booking-privacy-consent'>{consentCopy.required}</label></div>
                  <div className='form-consent'><input id='booking-updates-consent' name='updatesConsent' type='checkbox' /><label htmlFor='booking-updates-consent'>{consentCopy.optional}</label></div>
                </div>
                <button type='submit' className='btn btn-primary btn-lg btn-submit'>{isContact ? 'Send Message' : 'Request Consultation'} <Icon name='send' size={18} /></button>
              </form>
            </div>
          </div>

          <aside className='booking-sidebar'>
            <div className='booking-info-card' data-reveal>
              <span className='booking-info-art'><SceneArt variant='counsel' tone='navy' /></span>
              <span className='eyebrow eyebrow--light'>Deneo Liontari Consult</span>
              <h2>Let&apos;s start a conversation.</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.</p>
              <div className='booking-contact-list'>
                <a href='mailto:hello@dlc.example'><span><Icon name='mail' size={19} /></span><div><small>Email us</small><strong>hello@dlc.example</strong></div></a>
                <a href='tel:+00000000000'><span><Icon name='phone' size={19} /></span><div><small>Call us</small><strong>+000 (000) 000 0000</strong></div></a>
                <div><span><Icon name='pin' size={19} /></span><div><small>Visit us</small><strong>123 Lorem Street, Lagos</strong></div></div>
              </div>
            </div>
            <div className='booking-hours-card' data-reveal>
              <span className='booking-hours-icon'><Icon name='clock' size={24} /></span>
              <div><h3>Office Hours</h3><p>Monday - Friday: 09:00 - 17:00</p><p>Saturday: 10:00 - 14:00</p><p>Sunday: Lorem ipsum closed</p></div>
            </div>
            <div className='booking-help-card' data-reveal>
              <span><Icon name='headset' size={24} /></span>
              <div><h3>Need quick help?</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis.</p><a href='mailto:hello@dlc.example' className='text-link'>Email our team <Icon name='arrow-right' size={15} /></a></div>
            </div>
          </aside>
        </div>
      </section>

      <section className='section booking-expect-section'>
        <div className='container'>
          <div className='booking-expect-grid'>
            <div data-reveal><span className='eyebrow'>What To Expect</span><h2>A simple, thoughtful process.</h2></div>
            {[
              ['message', 'We listen first', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.'],
              ['compass', 'We shape the path', 'Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum.'],
              ['cap', 'We move forward', 'Aenean lacinia bibendum nulla sed consectetur praesent commodo cursus magna.'],
            ].map(([icon, title, text], index) => (
              <article key={title} data-reveal style={{ '--delay': `${index * 80}ms` }}><span>0{index + 1}</span><i><Icon name={icon} size={22} /></i><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
