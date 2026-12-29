import { Link } from '../router'
import { team } from '../data/team'
import { PortraitArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero, SectionHeading } from '../components/Shared'
import { socialLinks } from '../data/content'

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
            {person.image ? <img className='person-portrait' src={person.image} alt={person.name} /> : <PortraitArt variant={person.variant} name={person.name} className='person-portrait' />}
            <div className='person-portrait-badge'><span><Icon name='award' size={22} /></span><div><small>DLC Consultant</small><strong>{person.focus}</strong></div></div>
          </div>
          <div className='person-profile-copy' data-reveal>
            <span className='eyebrow'>Profile</span>
            <h2>{person.name}</h2>
            <h3>{person.role}</h3>
            <p className='lead'>{person.bio}</p>
            {person.summary && <p>{person.summary}</p>}
            {person.quote && <blockquote className='person-quote'><Icon name='quote' size={25} /><p>{person.quote}</p></blockquote>}
            <div className='person-expertise'>
              <h3>Areas of Focus</h3>
              <div>{person.expertise.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
            <div className='person-actions'>
              <Link to='/book-consultation' className='btn btn-primary'>Book with {person.name.split(' ')[0]} <Icon name='calendar' size={17} /></Link>
              <Link to='/contact' className='btn btn-outline'><Icon name='message' size={17} /> Contact Our Team</Link>
            </div>
            <div className='person-social-row'>
              <span>DLC Social</span><a href={socialLinks.instagram} target='_blank' rel='noreferrer' aria-label='DLC Scholars on Instagram'><Icon name='instagram' size={17} /></a>
            </div>
          </div>
        </div>
      </section>

      {otherPeople.length > 0 && (
        <section className='section related-people-section'>
          <div className='container'>
            <div className='related-head' data-reveal>
              <SectionHeading eyebrow='Our Staff' title='Meet More of the Team' />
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
      )}

      <CtaBand title='Let us connect you with the right adviser.' />
    </>
  )
}
