import { legalPages } from '../data/content'
import Icon from '../components/Icon'
import { PageHero } from '../components/Shared'

export default function LegalPage({ page }) {
  const content = legalPages[page]
  if (!content) return null

  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        intro={content.intro}
        crumbs={[{ label: content.title }]}
      />
      <section className='section legal-section'>
        <div className='container legal-grid'>
          <aside className='legal-sidebar' data-reveal>
            <span>On This Page</span>
            <nav aria-label='On this page'>
              {content.sections.map((section, index) => <a key={section.id} href={`#${section.id}`}><em>0{index + 1}</em>{section.title}</a>)}
            </nav>
            <div className='legal-help'><Icon name='headset' size={22} /><div><strong>Lorem ipsum?</strong><p>Consectetur adipiscing elit.</p><a href='mailto:hello@dlc.example'>hello@dlc.example</a></div></div>
          </aside>
          <div className='legal-document' data-reveal>
            <div className='legal-updated'><span><Icon name='calendar' size={16} /></span>{content.updated}</div>
            {content.sections.map((section, index) => (
              <section key={section.id} id={section.id}>
                <span className='legal-section-number'>0{index + 1}</span>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.list && <ul>{section.list.map((item) => <li key={item}><Icon name='check-circle' size={18} /><span>{item}</span></li>)}</ul>}
              </section>
            ))}
            <div className='legal-contact-box'>
              <span><Icon name='mail' size={23} /></span>
              <div><h3>Lorem ipsum dolor sit amet?</h3><p>Consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.</p></div>
              <a href='mailto:hello@dlc.example' className='btn btn-primary'>Contact Us <Icon name='arrow-up-right' size={16} /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
