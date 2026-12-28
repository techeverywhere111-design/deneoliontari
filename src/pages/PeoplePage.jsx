import { Link } from '../router'
import { team } from '../data/team'
import { PortraitArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero, SectionHeading } from '../components/Shared'

const peopleValues = [
  { icon: 'heart', title: 'Lorem ipsum care', text: 'Consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.' },
  { icon: 'target', title: 'Dolor sit amet', text: 'Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum.' },
  { icon: 'sparkles', title: 'Consectetur elit', text: 'Aenean lacinia bibendum nulla sed consectetur praesent commodo cursus magna.' },
]

export default function PeoplePage() {
  return (
    <>
      <PageHero
        eyebrow='Meet DLC'
        title='People'
        intro='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.'
        crumbs={[{ label: 'People' }]}
      />

      <section className='section people-intro-section'>
        <div className='container people-intro-grid'>
          <SectionHeading eyebrow='Our Team' title='People Behind the Possibilities' text='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla, sed posuere consectetur est at lobortis.' />
          <div className='people-intro-note' data-reveal>
            <span><Icon name='quote' size={25} /></span>
            <p>Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum cras mattis consectetur purus sit amet fermentum.</p>
            <Link to='/book-consultation' className='text-link'>Meet an adviser <Icon name='arrow-right' size={15} /></Link>
          </div>
        </div>

        <div className='container team-grid'>
          {team.map((member, index) => (
            <article className='team-card' key={member.slug} data-reveal style={{ '--delay': `${(index % 3) * 80}ms` }}>
              <div className='team-card-visual'>
                <PortraitArt variant={member.variant} name={member.name} />
                <span className='team-focus'>{member.focus}</span>
                <div className='team-socials'>
                  <a href='#linkedin' aria-label={`${member.name} on LinkedIn`}><Icon name='linkedin' size={17} /></a>
                  <a href='#x' aria-label={`${member.name} on X`}><Icon name='x' size={15} /></a>
                  <a href='mailto:hello@dlc.example' aria-label={`Email ${member.name}`}><Icon name='mail' size={17} /></a>
                </div>
              </div>
              <div className='team-card-body'>
                <span className='team-card-number'>0{index + 1}</span>
                <div><h3><Link to={`/people/${member.slug}`}>{member.name}</Link></h3><p>{member.role}</p></div>
                <Link to={`/people/${member.slug}`} className='team-card-arrow' aria-label={`View profile for ${member.name}`}><Icon name='arrow-up-right' size={19} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className='section people-values-section'>
        <div className='container'>
          <div className='people-values'>
            {peopleValues.map((value, index) => (
              <article key={value.title} data-reveal style={{ '--delay': `${index * 80}ms` }}>
                <span><Icon name={value.icon} size={25} /></span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title='Work with people who listen first.' />
    </>
  )
}
