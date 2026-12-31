import { Link } from '../router'
import { posts } from '../data/posts'
import { SceneArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero } from '../components/Shared'

function ScholarshipItem({ item }) {
  return (
    <div className='article-item'>
      <h4>{item.title}</h4>
      {item.description && <p>{item.description}</p>}
      {item.details?.length > 0 && (
        <ul className='article-list'>
          {item.details.map((detail) => (
            <li key={detail.label}>
              <strong>{detail.label}:</strong> {detail.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function ArticlePage({ slug }) {
  const post = posts.find((item) => item.slug === slug)
  if (!post) return null
  const related = posts.filter((item) => item.slug !== slug).slice(0, 3)
  const leadParagraphs = Array.isArray(post.lead) ? post.lead : [post.lead].filter(Boolean)

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        intro={post.excerpt}
        crumbs={[{ label: 'Blog', to: '/blog' }, { label: 'Article' }]}
      />

      <article className='article-section'>
        <div className='container article-container'>
          <div className='article-meta-row' data-reveal>
            <div className='article-author'>
              <span className='article-author-avatar'>DLC</span>
              <div><small>Written by</small><strong>Deneo Liontari Consult</strong></div>
            </div>
            <div className='article-meta-items'><span><Icon name='calendar' size={16} /> {post.date}</span><span><Icon name='clock' size={16} /> {post.readTime}</span><span><Icon name='document' size={16} /> {post.category}</span></div>
          </div>

          <SceneArt variant={post.art} tone={post.tone} className='article-hero-art' />

          <div className='article-layout'>
            <aside className='article-share' aria-label='Share article'>
              <span>Share</span>
              <a href='#linkedin' aria-label='Share on LinkedIn'><Icon name='linkedin' size={17} /></a>
              <a href='#x' aria-label='Share on X'><Icon name='x' size={15} /></a>
              <a href='#facebook' aria-label='Share on Facebook'><Icon name='facebook' size={17} /></a>
              <a href='mailto:hello@dlc.example' aria-label='Share by email'><Icon name='mail' size={17} /></a>
            </aside>
            <div className='article-body'>
              {leadParagraphs.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'article-lead' : 'article-intro-p'}>{paragraph}</p>
              ))}

              {post.sections?.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

                  {section.table && (
                    <div className='article-table-wrap'>
                      <table className='article-table'>
                        <thead>
                          <tr>
                            {section.table.headers.map((header) => (
                              <th key={header} scope='col'>{header}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row[0]}>
                              {row.map((cell, cellIndex) => (
                                <td key={cellIndex}>{cellIndex === 0 ? <strong>{cell}</strong> : cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.groups?.map((group) => (
                    <div className='article-group' key={group.title}>
                      <h3>{group.title}</h3>
                      {group.items.map((item) => <ScholarshipItem key={item.title} item={item} />)}
                    </div>
                  ))}

                  {section.items?.map((item) => <ScholarshipItem key={item.title} item={item} />)}

                  {section.richList && (
                    <ul className='article-list'>
                      {section.richList.map((entry) => (
                        <li key={entry.label}>
                          <strong>{entry.label}:</strong> {entry.text}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.list && (
                    <ul className='article-list'>
                      {section.list.map((entry) => <li key={entry}>{entry}</li>)}
                    </ul>
                  )}
                </section>
              ))}
              {post.tags?.length > 0 && (
                <div className='article-tags'>
                  <span>Tags:</span>
                  {post.tags.map((tag) => (
                    <Link key={tag} to='/blog'>{tag}</Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className='article-cta-card' data-reveal>
            <div className='article-author-large'>
              <span>DLC</span>
              <div>
                <small>Deneo Liontari Consult</small>
                <h3>{post.cta?.title || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}</h3>
                <p>{post.cta?.text || 'Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum.'}</p>
              </div>
            </div>
            <Link to='/book-consultation' className='btn btn-primary'>Book Consultation <Icon name='arrow-up-right' size={17} /></Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className='section article-related-section'>
          <div className='container'>
            <div className='related-head' data-reveal>
              <div className='section-heading'><span className='eyebrow'>Keep Reading</span><h2>Related Insights</h2></div>
              <Link to='/blog' className='text-link'>View All Insights <Icon name='arrow-right' size={16} /></Link>
            </div>
            <div className='post-grid post-grid--preview'>
              {related.map((item, index) => (
                <article className='post-card' key={item.slug} data-reveal style={{ '--delay': `${index * 75}ms` }}>
                  <Link to={`/blog/${item.slug}`} className='post-card-visual' aria-label={item.title}><SceneArt variant={item.art} tone={item.tone} /><span className='post-category'>{item.category}</span><span className='post-read-icon'><Icon name='arrow-up-right' size={19} /></span></Link>
                  <div className='post-card-body'><div className='post-meta'><span>{item.date}</span><i /><span>{item.readTime}</span></div><h3><Link to={`/blog/${item.slug}`}>{item.title}</Link></h3><p>{item.excerpt}</p><Link to={`/blog/${item.slug}`} className='text-link'>Read More <Icon name='arrow-right' size={15} /></Link></div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
