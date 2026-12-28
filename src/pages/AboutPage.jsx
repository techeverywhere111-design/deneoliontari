import { Link } from '../router'
import { SceneArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero, SectionHeading, TrustStrip } from '../components/Shared'

const whatWeDo = [
  {
    icon: 'lightbulb',
    tone: 'blue',
    title: 'Creative Solutions',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
  },
  {
    icon: 'award',
    tone: 'gold',
    title: 'Quality Work',
    text: 'Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum cras mattis consectetur purus.',
  },
  {
    icon: 'users',
    tone: 'navy',
    title: 'Professional Team',
    text: 'Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna vel scelerisque nisl consectetur et.',
  },
]

const missionPoints = [
  {
    number: '01',
    title: 'Lorem ipsum dolor sit amet',
    text: 'Consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
  },
  {
    number: '02',
    title: 'Vestibulum id ligula porta',
    text: 'Felis euismod semper. Maecenas faucibus mollis interdum. Cras mattis consectetur purus sit amet fermentum.',
  },
  {
    number: '03',
    title: 'Donec ullamcorper nulla non',
    text: 'Metus auctor fringilla. Praesent commodo cursus magna, vel scelerisque nisl consectetur et donec sed odio.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow='About Deneo Liontari Consult'
        title='About Us'
        intro='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.'
        crumbs={[{ label: 'About' }]}
      />

      <section className='section about-intro-section'>
        <div className='container'>
          <TrustStrip />
          <div className='about-intro-grid'>
            <div className='about-intro-visual' data-reveal>
              <SceneArt variant='advising' tone='blue' className='about-main-art' />
              <div className='about-floating-note'>
                <span><Icon name='globe' size={22} /></span>
                <div><strong>Lorem ipsum</strong><small>Consectetur adipiscing elit</small></div>
              </div>
            </div>
            <div className='about-intro-copy' data-reveal>
              <SectionHeading eyebrow='About The Agency' title='Empowering Bold Ideas with Strategic Support' />
              <p className='lead'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</p>
              <p>Donec ullamcorper nulla non metus auctor fringilla. Cras mattis consectetur purus sit amet fermentum. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum.</p>
              <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
              <div className='about-mini-features'>
                <span><Icon name='check-circle' size={19} /> Lorem ipsum dolor</span>
                <span><Icon name='check-circle' size={19} /> Consectetur adipiscing</span>
                <span><Icon name='check-circle' size={19} /> Integer posuere erat</span>
                <span><Icon name='check-circle' size={19} /> Donec ullamcorper</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='section what-we-do-section'>
        <div className='container'>
          <SectionHeading eyebrow='Our Difference' title='What We Do' text='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.' align='center' />
          <div className='feature-card-grid'>
            {whatWeDo.map((item, index) => (
              <article className={`feature-card feature-card--${item.tone}`} key={item.title} data-reveal style={{ '--delay': `${index * 90}ms` }}>
                <span className='feature-card-number'>0{index + 1}</span>
                <span className='feature-card-icon'><Icon name={item.icon} size={30} /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className='feature-card-line' />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='section excellence-section'>
        <div className='container excellence-grid'>
          <div className='excellence-copy' data-reveal>
            <SectionHeading eyebrow='Powered by Innovation' title='Excellence Driven by Technology' />
            <p className='lead'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</p>
            <p>Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum. Donec ullamcorper nulla non metus auctor fringilla.</p>
            <div className='excellence-list'>
              <div><span><Icon name='target' size={22} /></span><div><strong>Lorem ipsum dolor sit amet</strong><p>Consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.</p></div></div>
              <div><span><Icon name='sparkles' size={22} /></span><div><strong>Vestibulum id ligula porta felis</strong><p>Euismod semper. Maecenas faucibus mollis interdum cras mattis consectetur.</p></div></div>
              <div><span><Icon name='route' size={22} /></span><div><strong>Aenean lacinia bibendum nulla</strong><p>Sed consectetur. Praesent commodo cursus magna vel scelerisque nisl.</p></div></div>
            </div>
          </div>
          <div className='excellence-visual' data-reveal>
            <SceneArt variant='laptop' tone='sky' className='excellence-art' />
            <div className='excellence-insight'>
              <span className='excellence-insight-icon'><Icon name='sparkles' size={20} /></span>
              <div><small>Lorem ipsum</small><strong>98% consectetur</strong></div>
              <div className='excellence-bars'><i /><i /><i /><i /></div>
            </div>
          </div>
        </div>
      </section>

      <section className='section mission-section'>
        <div className='container mission-grid'>
          <div className='mission-copy' data-reveal>
            <SectionHeading eyebrow='Our Mission' title='We Think Like Builders, Not Just Advisers' text='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.' />
            <div className='mission-points'>
              {missionPoints.map((point) => (
                <div className='mission-point' key={point.number}>
                  <span>{point.number}</span>
                  <div><h3>{point.title}</h3><p>{point.text}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className='mission-visual' data-reveal>
            <SceneArt variant='graduation' tone='gold' className='mission-art' />
            <div className='mission-statement'>
              <span><Icon name='quote' size={28} /></span>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla, sed posuere consectetur est at lobortis.</p>
              <Link to='/focus' className='text-link text-link--light'>Explore Practice Focus <Icon name='arrow-right' size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title='Let us build your next chapter.' />
    </>
  )
}
