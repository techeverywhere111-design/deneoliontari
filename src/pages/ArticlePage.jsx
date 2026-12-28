import { Link } from '../router'
import { articleSections, posts } from '../data/posts'
import { SceneArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero } from '../components/Shared'

export default function ArticlePage({ slug }) {
  const post = posts.find((item) => item.slug === slug)
  if (!post) return null
  const related = posts.filter((item) => item.slug !== slug).slice(0, 3)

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
            <div className='article-body' data-reveal>
              <p className='article-lead'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla, sed posuere consectetur est at lobortis.</p>
              {articleSections.map((section, index) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {index === 0 && (
                    <blockquote>
                      <Icon name='quote' size={27} />
                      <p>Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum. Cras mattis consectetur purus sit amet fermentum.</p>
                      <cite>— Lorem Ipsum</cite>
                    </blockquote>
                  )}
                  {index === 1 && <ul className='article-list'><li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li><li>Vestibulum id ligula porta felis euismod semper.</li><li>Maecenas faucibus mollis interdum cras mattis consectetur.</li></ul>}
                </section>
              ))}
              <div className='article-tags'><span>Tags:</span><a href='#lorem'>Lorem Ipsum</a><a href='#dolor'>Dolor Sit</a><a href='#consectetur'>Consectetur</a></div>
            </div>
          </div>

          <div className='article-cta-card' data-reveal>
            <div className='article-author-large'><span>DLC</span><div><small>Deneo Liontari Consult</small><h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h3><p>Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum.</p></div></div>
            <Link to='/book-consultation' className='btn btn-primary'>Book Consultation <Icon name='arrow-up-right' size={17} /></Link>
          </div>
        </div>
      </article>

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

      <CtaBand />
    </>
  )
}
