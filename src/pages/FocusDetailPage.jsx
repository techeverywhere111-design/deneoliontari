import { Link } from '../router'
import { workSteps } from '../data/content'
import { services } from '../data/siteData'
import { SceneArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero, SectionHeading } from '../components/Shared'

export default function FocusDetailPage({ slug }) {
  const service = services.find((item) => item.slug === slug)
  if (!service) return null
  const currentIndex = services.findIndex((item) => item.slug === slug)
  const nextService = services[(currentIndex + 1) % services.length]
  const related = services.filter((item) => item.slug !== slug).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow='Practice Focus'
        title={service.title}
        intro={service.summary}
        crumbs={[{ label: 'Practice Focus', to: '/focus' }, { label: service.title }]}
      />

      <section className='section detail-intro-section'>
        <div className='container detail-intro-grid'>
          <div className='detail-visual' data-reveal>
            <SceneArt variant={service.art} tone={service.tone} className='detail-art' />
            <div className='detail-visual-badge'>
              <span><Icon name={service.icon} size={26} /></span>
              <div><small>DLC Practice Focus</small><strong>Lorem ipsum dolor sit</strong></div>
            </div>
          </div>
          <div className='detail-copy' data-reveal>
            <SectionHeading eyebrow='Overview' title='Lorem ipsum dolor sit amet' />
            <p className='lead'>{service.short}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla, sed posuere consectetur est at lobortis.</p>
            <p>Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur. Cras mattis consectetur purus sit amet fermentum.</p>
            <div className='detail-highlight'>
              <span><Icon name='quote' size={24} /></span>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.</p>
            </div>
            <div className='detail-actions'>
              <Link to='/book-consultation' className='btn btn-primary'>Book Consultation <Icon name='calendar' size={17} /></Link>
              <Link to='/focus' className='btn btn-outline'><Icon name='arrow-left' size={17} /> All Services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className='section detail-deliverables-section'>
        <div className='container detail-deliverables-grid'>
          <div data-reveal>
            <SectionHeading eyebrow='What Is Included' title='Deliverables & Support' text='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.' />
            <ul className='deliverables-list'>
              {service.deliverables.map((item, index) => (
                <li key={item}><span>0{index + 1}</span><strong>{item}</strong><Icon name='check-circle' size={21} /></li>
              ))}
            </ul>
          </div>
          <div className='detail-list-card' data-reveal>
            <span className='eyebrow eyebrow--light'>Focus Areas</span>
            <h3>Lorem ipsum dolor sit amet</h3>
            <ul>
              {service.details.map((detail) => <li key={detail}><Icon name='check' size={16} /><span>{detail}</span></li>)}
            </ul>
            <div className='detail-help'>
              <span><Icon name='headset' size={23} /></span>
              <div><small>Need support choosing?</small><Link to='/contact'>Talk to our team <Icon name='arrow-right' size={14} /></Link></div>
            </div>
          </div>
        </div>
      </section>

      <section className='section detail-process-section'>
        <div className='container'>
          <SectionHeading eyebrow='Our Approach' title='A Clear Path Forward' text='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.' align='center' />
          <div className='detail-process-grid'>
            {workSteps.map((step, index) => (
              <article key={step.number} data-reveal style={{ '--delay': `${index * 80}ms` }}>
                <span className='detail-process-number'>{step.number}</span>
                <span className='detail-process-icon'><Icon name={step.icon} size={25} /></span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='section related-section'>
        <div className='container'>
          <div className='related-head' data-reveal>
            <SectionHeading eyebrow='Continue Exploring' title='Related Practice Areas' />
            <Link to={`/focus/${nextService.slug}`} className='text-link'>Next Service: {nextService.title} <Icon name='arrow-right' size={16} /></Link>
          </div>
          <div className='related-grid'>
            {related.map((item, index) => (
              <article className='related-card' key={item.slug} data-reveal style={{ '--delay': `${index * 70}ms` }}>
                <Link to={`/focus/${item.slug}`} className='related-card-art'><SceneArt variant={item.art} tone={item.tone} /></Link>
                <div><span><Icon name={item.icon} size={18} /> 0{services.indexOf(item) + 1}</span><h3><Link to={`/focus/${item.slug}`}>{item.title}</Link></h3><p>{item.short}</p><Link to={`/focus/${item.slug}`} className='text-link'>Read More <Icon name='arrow-right' size={15} /></Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title='Let us map your next step.' />
    </>
  )
}
