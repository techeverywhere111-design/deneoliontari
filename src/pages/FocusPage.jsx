import { useState } from 'react'
import { Link } from '../router'
import { faqs, workSteps } from '../data/content'
import { services } from '../data/siteData'
import { SceneArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero, SectionHeading } from '../components/Shared'

export default function FocusPage() {
  const [expanded, setExpanded] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <>
      <PageHero
        eyebrow='What We Do'
        title='Practice Focus'
        intro='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.'
        crumbs={[{ label: 'Practice Focus' }]}
      />

      <section className='section focus-cards-section'>
        <div className='container'>
          <div className='focus-intro-row' data-reveal>
            <SectionHeading eyebrow='Our Expertise' title='Focused Support for Every Stage' />
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla, sed posuere consectetur est at lobortis.</p>
          </div>
          <div className='focus-card-grid'>
            {services.map((service, index) => {
              const isExpanded = expanded === service.slug
              return (
                <article className={`focus-card ${isExpanded ? 'is-expanded' : ''} ${index === services.length - 1 ? 'focus-card--wide' : ''}`} key={service.slug} data-reveal style={{ '--delay': `${(index % 2) * 80}ms` }}>
                  <Link to={`/focus/${service.slug}`} className='focus-card-visual' aria-label={`Explore ${service.title}`}>
                    <SceneArt variant={service.art} tone={service.tone} />
                    <span className='focus-card-index'>0{index + 1}</span>
                    <span className='focus-card-open'><Icon name='arrow-up-right' size={18} /></span>
                  </Link>
                  <div className='focus-card-body'>
                    <div className='focus-card-title'>
                      <span className='focus-card-icon'><Icon name={service.icon} size={24} /></span>
                      <div><h2>{service.title}</h2><p>{service.short}</p></div>
                    </div>
                    <div className='focus-expandable' aria-hidden={!isExpanded}>
                      <div>
                        <p className='focus-summary'>{service.summary}</p>
                        <ul>{service.details.map((detail) => <li key={detail}><Icon name='check-circle' size={17} /><span>{detail}</span></li>)}</ul>
                        <div className='focus-card-links'>
                          <Link to={`/focus/${service.slug}`} className='text-link'>Explore Service <Icon name='arrow-right' size={15} /></Link>
                          <Link to='/book-consultation' className='text-link'>Book Consultation <Icon name='arrow-up-right' size={15} /></Link>
                        </div>
                      </div>
                    </div>
                    <button type='button' className='focus-toggle' onClick={() => setExpanded(isExpanded ? null : service.slug)} aria-expanded={isExpanded}>
                      {isExpanded ? 'Read Less' : 'Read More'} <Icon name={isExpanded ? 'minus' : 'plus'} size={16} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className='section process-section'>
        <div className='container process-grid'>
          <div className='process-visual' data-reveal>
            <SceneArt variant='advising' tone='navy' className='process-art' />
            <div className='process-card'>
              <span className='process-card-icon'><Icon name='calendar' size={23} /></span>
              <div><small>Lorem ipsum</small><strong>Book a discovery session</strong></div>
              <Link to='/book-consultation' aria-label='Book a discovery session'><Icon name='arrow-up-right' size={18} /></Link>
            </div>
          </div>
          <div className='process-copy'>
            <SectionHeading eyebrow='Simple & Clear' title='How We Work' text='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.' />
            <div className='process-steps'>
              {workSteps.map((step, index) => (
                <article className='process-step' key={step.number} data-reveal style={{ '--delay': `${index * 80}ms` }}>
                  <span className='process-step-number'>{step.number}</span>
                  <span className='process-step-icon'><Icon name={step.icon} size={23} /></span>
                  <div><h3>{step.title}</h3><p>{step.text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className='section faq-section'>
        <div className='container faq-grid'>
          <SectionHeading eyebrow='Lorem Ipsum' title='Frequently Asked Questions' text='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.' />
          <div className='faq-list' data-reveal>
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <article className={`faq-item ${isOpen ? 'is-open' : ''}`} key={faq.question}>
                  <button type='button' onClick={() => setOpenFaq(isOpen ? null : index)} aria-expanded={isOpen}>
                    <span>{faq.question}</span><i><Icon name={isOpen ? 'minus' : 'plus'} size={17} /></i>
                  </button>
                  <div className='faq-answer' aria-hidden={!isOpen}><div><p>{faq.answer}</p></div></div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand title='Not sure where to begin?' primaryLabel='Book Consultation' />
    </>
  )
}
