import { Link } from '../router'
import { SceneArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero, SectionHeading, TrustStrip } from '../components/Shared'

const whatWeDo = [
  {
    icon: 'globe',
    tone: 'blue',
    title: 'Global Postgraduate & Undergraduate Admissions',
    text: 'Guiding students into taught Master’s degrees, specialist LLMs, MBA/STEM programmes, and undergraduate pathways at reputable universities across the United Kingdom, the United States, Canada, and China.',
  },
  {
    icon: 'award',
    tone: 'gold',
    title: 'Professional & Dual-Qualification Pathways',
    text: 'Supporting Nigerian-trained lawyers and professionals in navigating international licensing frameworks, including the Solicitors Qualifying Examination (SQE) pathway for England and Wales.',
  },
  {
    icon: 'briefcase',
    tone: 'navy',
    title: 'Professional & Continuous Training Programmes',
    text: 'Designing and facilitating executive education, industry-recognized short courses, and continuous professional development (CPD) programmes that equip working professionals with globally competitive skills.',
  },
  {
    icon: 'route',
    tone: 'blue',
    title: 'Global Internships & Apprenticeship Pathways',
    text: 'Connecting students and early-career graduates with structured international internship placements and work-based apprenticeship pathways that combine practical industry experience with recognized credentials.',
  },
  {
    icon: 'users',
    tone: 'gold',
    title: 'Global Graduate & Professional Employment Opportunities',
    text: 'Partnering with international employers, recruitment networks, and mobility platforms to link vetted students and graduates with legitimate cross-border employment and career-placement opportunities worldwide.',
  },
  {
    icon: 'building',
    tone: 'navy',
    title: 'Multi-Jurisdiction Visa, Institutional & B2B Cohort Advisory',
    text: 'Providing structured compliance audits, immigration-readiness guidance tailored to the UK, US, Canada, and China, and bespoke B2B cohort programmes in collaboration with universities and career offices.',
  },
]

const missionPoints = [
  {
    number: '01',
    title: 'Our Vision',
    text: 'To be West Africa’s most trusted gateway for global academic access, continuous professional development, dual qualification, and ethical international employment mobility across the world’s leading education and economic hubs.',
  },
  {
    number: '02',
    title: 'Our Mission',
    text: 'To empower students, graduates, and professionals with transparent, compliance-driven advisory, tailored institutional and workplace pathways across the UK, US, Canada, China, and beyond, and end-to-end mentorship that unlock borderless career opportunities.',
  },
  {
    number: '03',
    title: 'Our Commitment',
    text: 'Every candidate undergoes rigorous academic, skills, financial, and credibility pre-screening before an application or employer referral is submitted—protecting both the candidate and our partner institutions.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow='About Deneo Liontari Consult'
        title='Bridging Talent with Global Academic, Training & Career Excellence'
        intro='Deneo Liontari Consult Ltd is a premier international education, workforce mobility, and professional pathways consultancy established in 2019. For over seven years, we have connected ambitious students, graduates, legal practitioners, and working professionals with accredited universities, structured training programmes, and global career opportunities across the United Kingdom, the United States, Canada, China, and key international markets.'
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
                <div><strong>Established 2019</strong><small>7+ years of global pathways</small></div>
              </div>
            </div>
            <div className='about-intro-copy' data-reveal>
              <SectionHeading eyebrow='Who We Are' title='Global Ambitions, Structured Pathways' />
              <p className='lead'>Operating at the intersection of international higher education advisory, continuous professional development, global employability, and cross-border regulatory compliance, we simplify complex academic and career transitions—turning global ambitions into structured, achievable milestones.</p>
              <p>Our work spans six integrated pillars across the United Kingdom, the United States, Canada, China, and key international markets, with specialist insight into differing academic standards, employer expectations, and immigration frameworks.</p>
              <p>We operate on a quality-over-quantity, compliance-first model tailored to the strict vetting standards of universities, training boards, and employers in the UK, North America, Asia, and beyond.</p>
              <div className='about-mini-features'>
                <span><Icon name='check-circle' size={19} /> International admissions</span>
                <span><Icon name='check-circle' size={19} /> Professional training</span>
                <span><Icon name='check-circle' size={19} /> Global mobility</span>
                <span><Icon name='check-circle' size={19} /> Compliance-first guidance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='section what-we-do-section'>
        <div className='container'>
          <SectionHeading eyebrow='What We Do & Our Global Landscape' title='Six Integrated Pillars' text='Navigating international admissions, overseas licensing, and global labour markets across multiple jurisdictions requires specialized insight into differing academic standards, employer expectations, and immigration frameworks.' align='center' />
          <div className='feature-card-grid feature-card-grid--six'>
            {whatWeDo.map((item, index) => (
              <article className={`feature-card feature-card--${item.tone}`} key={item.title} data-reveal style={{ '--delay': `${index * 90}ms` }}>
                <span className='feature-card-number'>{String(index + 1).padStart(2, '0')}</span>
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
            <SectionHeading eyebrow='How We Do It' title='Our Compliance-First Methodology' />
            <p className='lead'>Unlike volume-driven agencies, Deneo Liontari Consult Ltd operates on a quality-over-quantity, compliance-first model tailored to the strict vetting standards of universities, training boards, and employers in the UK, North America, Asia, and beyond.</p>
            <div className='excellence-list'>
              <div><span><Icon name='shield' size={22} /></span><div><strong>1. Rigorous Pre-Screening</strong><p>Every candidate undergoes a thorough academic, skills, financial, and credibility audit before an application or employer referral is submitted—protecting both the candidate and our partner institutions.</p></div></div>
              <div><span><Icon name='target' size={22} /></span><div><strong>2. Transparent, Jurisdiction-Specific Guidance</strong><p>We provide clear, realistic breakdowns of tuition structures, training outcomes, regulatory exemptions, employment compliance rules, and international timelines with zero hidden surprises.</p></div></div>
              <div><span><Icon name='route' size={22} /></span><div><strong>3. End-to-End Mentorship & Accountability</strong><p>From initial institution or programme selection and document verification through to peer-study accountability, career readiness, and pre-departure preparation, we support our candidates at every stage.</p></div></div>
            </div>
          </div>
          <div className='excellence-visual' data-reveal>
            <SceneArt variant='laptop' tone='sky' className='excellence-art' />
            <div className='excellence-insight'>
              <span className='excellence-insight-icon'><Icon name='sparkles' size={20} /></span>
              <div><small>Quality over quantity</small><strong>Compliance-first model</strong></div>
              <div className='excellence-bars'><i /><i /><i /><i /></div>
            </div>
          </div>
        </div>
      </section>

      <section className='section mission-section'>
        <div className='container mission-grid'>
          <div className='mission-copy' data-reveal>
            <SectionHeading eyebrow='Our Vision & Mission' title='What Drives Our Work' text='Turning global ambitions into structured, achievable milestones through transparent, tailored, end-to-end guidance.' />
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
              <p>Bridging Talent with Global Academic, Training & Career Excellence</p>
              <Link to='/focus' className='text-link text-link--light'>Explore Practice Focus <Icon name='arrow-right' size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className='section excellence-section leadership-section'>
        <div className='container excellence-grid'>
          <div className='excellence-copy' data-reveal>
            <SectionHeading eyebrow='Leadership & Governance' title='Led by Chiedozie Chukwujiuba Nwagu' />
            <p className='lead'>Deneo Liontari Consult Ltd is led by Chiedozie Chukwujiuba Nwagu, a Nigerian Barrister and Solicitor with approximately 10 years of post-call experience as a Nigerian Immigration Lawyer, a Master of Laws (LLM) with Distinction from Bournemouth University (UK), and extensive leadership experience in higher-education career advisory as a Career Development and Global Opportunities Specialist.</p>
            <p>We adhere strictly to international ethical recruitment and placement frameworks—including the UK Agent Quality Framework (AQF) and global institutional compliance standards—maintaining transparent corporate governance across all institutional, corporate, and private advisory engagements.</p>
          </div>
          <div className='excellence-visual' data-reveal>
            <SceneArt variant='advising' tone='gold' className='excellence-art' />
            <div className='excellence-insight'>
              <span className='excellence-insight-icon'><Icon name='award' size={20} /></span>
              <div><small>Ethical recruitment</small><strong>AQF-aligned governance</strong></div>
              <div className='excellence-bars'><i /><i /><i /><i /></div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title='Let us build your next chapter.' />
    </>
  )
}
