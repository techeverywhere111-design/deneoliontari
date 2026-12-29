import { Link } from '../router'
import { team } from '../data/team'
import { PortraitArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero, SectionHeading } from '../components/Shared'

const peopleValues = [
  { icon: 'shield', title: 'Integrity & Compliance', text: 'We approach every candidate relationship with transparency, ethical standards, and careful regulatory awareness.' },
  { icon: 'heart', title: 'Personal Support', text: 'Our staff take time to understand individual goals, circumstances, and timelines before recommending a pathway.' },
  { icon: 'globe', title: 'Global Perspective', text: 'We combine cross-border academic and labour-market insight with practical, end-to-end guidance.' },
]

export default function PeoplePage() {
  return (
    <>
      <PageHero
        eyebrow='Our Staff'
        title='People'
        intro='Meet the people at Deneo Liontari Consult who guide students, graduates, and professionals toward their academic and career goals.'
        crumbs={[{ label: 'People' }]}
      />

      <section className='section people-intro-section'>
        <div className='container people-intro-grid'>
          <SectionHeading eyebrow='Our Staff' title='The People Behind the Possibilities' text='Our advisory team brings together legal, immigration, higher-education, and career-development expertise to support every stage of a candidate’s journey.' />
          <div className='people-intro-note' data-reveal>
            <span><Icon name='quote' size={25} /></span>
            <p>We believe good guidance starts with listening carefully, explaining clearly, and staying accountable from first conversation to next milestone.</p>
            <Link to='/book-consultation' className='text-link'>Book with an adviser <Icon name='arrow-right' size={15} /></Link>
          </div>
        </div>

        <div className='container team-grid'>
          {team.map((member, index) => (
            <article className='team-card' key={member.slug} data-reveal style={{ '--delay': `${(index % 3) * 80}ms` }}>
              <div className='team-card-visual'>
                {member.image ? <img className='team-photo' src={member.image} alt={member.name} /> : <PortraitArt variant={member.variant} name={member.name} />}
                <span className='team-focus'>{member.focus}</span>
                <div className='team-socials team-socials--visible'>
                  <Link to={`/people/${member.slug}`} aria-label={`View ${member.name}'s profile`}><Icon name='arrow-up-right' size={17} /></Link>
                </div>
              </div>
              <div className='team-card-body'>
                <span className='team-card-number'>{String(index + 1).padStart(2, '0')}</span>
                <div><h3><Link to={`/people/${member.slug}`}>{member.name}</Link></h3><p>{member.role}</p></div>
                <Link to={`/people/${member.slug}`} className='team-card-arrow' aria-label={`View profile for ${member.name}`}><Icon name='arrow-up-right' size={19} /></Link>
              </div>
            </article>
          ))}

          {[1, 2].map((slot, index) => (
            <article className='team-card team-card--placeholder' key={`staff-slot-${slot}`} data-reveal style={{ '--delay': `${(index + 1) * 80}ms` }}>
              <div className='team-card-visual team-card-visual--placeholder'>
                <span><Icon name='user' size={42} /></span>
                <small>Staff photograph</small>
              </div>
              <div className='team-card-body'>
                <span className='team-card-number'>{String(team.length + index + 1).padStart(2, '0')}</span>
                <div><h3>Staff Profile</h3><p>Name, role &amp; biography to be added</p></div>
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
