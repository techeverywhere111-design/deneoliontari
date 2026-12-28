import { Link } from '../router'
import { team } from '../data/team'
import { PortraitArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero, SectionHeading } from '../components/Shared'

export default function PersonDetailPage({ slug }) {
  const person = team.find((member) => member.slug === slug)
  if (!person) return null
  const otherPeople = team.filter((member) => member.slug !== slug).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow='Our People'
        title={person.name}
        intro={`${person.role} · ${person.focus}`}
        crumbs={[{ label: 'People', to: '/people' }, { label: person.name }]}
      />

      <section className='section person-profile-section'>
        <div className='container person-profile-grid'>
          <div className='person-portrait-wrap' data-reveal>
            <PortraitArt variant={person.variant} name={person.name} className='person-portrait' />
            <div className='person-portrait-badge'><span><Icon name='award' size={22} /></span><div><small>DLC Consultant</small><strong>{person.focus}</strong></div></div>
          </div>
          <div className='person-profile-copy' data-reveal>
            <span className='eyebrow'>Profile</span>
            <h2>{person.name}</h2>
            <h3>{person.role}</h3>
            <p className='lead'>{person.bio}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla, sed posuere consectetur est at lobortis.</p>
            <p>Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur cras mattis consectetur purus sit amet fermentum.</p>
            <blockquote className='person-quote'><Icon name='quote' size={25} /><p>{person.quote}</p></blockquote>
            <div className='person-expertise'>
              <h3>Areas of Focus</h3>
              <div>{person.expertise.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
            <div className='person-actions'>
              <Link to='/book-consultation' className='btn btn-primary'>Book with {person.name.split(' ')[0]} <Icon name='calendar' size={17} /></Link>
              <a href='mailto:hello@dlc.example' className='btn btn-outline'><Icon name='mail' size={17} /> Send Email</a>
            </div>
            <div className='person-social-row'>
              <span>Connect</span><a href='#linkedin' aria-label='LinkedIn'><Icon name='linkedin' size={17} /></a><a href='#x' aria-label='X'><Icon name='x' size={15} /></a><a href='#instagram' aria-label='Instagram'><Icon name='instagram' size={17} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className='section related-people-section'>
        <div className='container'>
          <div className='related-head' data-reveal>
            <SectionHeading eyebrow='Our People' title='Meet More of the Team' />
            <Link to='/people' className='text-link'>View All People <Icon name='arrow-right' size={16} /></Link>
          </div>
          <div className='team-grid team-grid--related'>
            {otherPeople.map((member, index) => (
              <article className='team-card' key={member.slug} data-reveal style={{ '--delay': `${index * 80}ms` }}>
                <div className='team-card-visual'>
                  <PortraitArt variant={member.variant} name={member.name} />
                  <span className='team-focus'>{member.focus}</span>
                </div>
                <div className='team-card-body'>
                  <div><h3><Link to={`/people/${member.slug}`}>{member.name}</Link></h3><p>{member.role}</p></div>
                  <Link to={`/people/${member.slug}`} className='team-card-arrow' aria-label={`View profile for ${member.name}`}><Icon name='arrow-up-right' size={19} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title='Let us connect you with the right adviser.' />
    </>
  )
}
