import { useMemo, useState } from 'react'
import { Link } from '../router'
import { postCategories, posts } from '../data/posts'
import { SceneArt } from '../components/Artwork'
import Icon from '../components/Icon'
import { CtaBand, PageHero } from '../components/Shared'

const PAGE_SIZE = 4

export default function BlogPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(1)

  const filteredPosts = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return posts.filter((post) => {
      const inCategory = category === 'All' || post.category === category
      const inSearch = !needle || post.title.toLowerCase().includes(needle) || post.excerpt.toLowerCase().includes(needle) || post.category.toLowerCase().includes(needle)
      return inCategory && inSearch
    })
  }, [query, category])

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pagePosts = filteredPosts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  const isFiltered = query.trim() || category !== 'All'

  const selectCategory = (nextCategory) => {
    setCategory(nextCategory)
    setPage(1)
  }

  return (
    <>
      <PageHero
        eyebrow='Ideas & Perspectives'
        title='Our Insights'
        intro='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.'
        crumbs={[{ label: 'Blog' }]}
      />

      <section className='section blog-page-section'>
        <div className='container'>
          <div className='blog-toolbar' data-reveal>
            <div className='blog-search'>
              <Icon name='search' size={20} />
              <label className='sr-only' htmlFor='blog-search-input'>Search insights and articles</label>
              <input id='blog-search-input' type='search' value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} placeholder='Search insights and articles...' />
              {query && <button type='button' onClick={() => { setQuery(''); setPage(1) }} aria-label='Clear search'><Icon name='close' size={16} /></button>}
            </div>
            <div className='blog-filters' aria-label='Filter posts by category'>
              {postCategories.map((item) => <button type='button' key={item} className={category === item ? 'is-active' : ''} onClick={() => selectCategory(item)}>{item}</button>)}
            </div>
          </div>

          <div className='blog-results-meta' data-reveal>
            <span>Showing <strong>{pagePosts.length}</strong> of <strong>{filteredPosts.length}</strong> lorem ipsum articles</span>
            {isFiltered && <button type='button' onClick={() => { setQuery(''); setCategory('All'); setPage(1) }}>Reset filters <Icon name='close' size={14} /></button>}
          </div>

          {pagePosts.length > 0 ? (
            <div className='post-grid post-grid--blog'>
              {pagePosts.map((post, index) => (
                <article className={`post-card ${index === 0 ? 'post-card--featured' : ''}`} key={post.slug} data-reveal style={{ '--delay': `${index * 70}ms` }}>
                  <Link to={`/blog/${post.slug}`} className='post-card-visual' aria-label={post.title}>
                    <SceneArt variant={post.art} tone={post.tone} />
                    <span className='post-category'>{post.category}</span>
                    <span className='post-read-icon'><Icon name='arrow-up-right' size={19} /></span>
                  </Link>
                  <div className='post-card-body'>
                    <div className='post-meta'><span>{post.category}</span><i /><span>{post.readTime}</span></div>
                    <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
                    <p>{post.excerpt}</p>
                    <div className='post-card-footer'>
                      <span><Icon name='calendar' size={15} /> {post.date}</span>
                      <Link to={`/blog/${post.slug}`} className='text-link'>Read More <Icon name='arrow-right' size={15} /></Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className='blog-empty' data-reveal>
              <span><Icon name='search' size={34} /></span>
              <h2>No lorem ipsum articles found</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Try another search or category.</p>
              <button type='button' className='btn btn-primary' onClick={() => { setQuery(''); setCategory('All'); setPage(1) }}>View All Insights</button>
            </div>
          )}

          {filteredPosts.length > PAGE_SIZE && (
            <nav className='pagination' aria-label='Blog pagination'>
              <button type='button' onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={safePage === 1}><Icon name='chevron-left' size={16} /> Previous</button>
              <div>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => <button type='button' key={number} className={safePage === number ? 'is-active' : ''} onClick={() => setPage(number)} aria-current={safePage === number ? 'page' : undefined}>{number}</button>)}
              </div>
              <button type='button' onClick={() => setPage((value) => Math.min(totalPages, value + 1))} disabled={safePage === totalPages}>Next <Icon name='chevron-right' size={16} /></button>
            </nav>
          )}
        </div>
      </section>

      <CtaBand eyebrow='Stay Curious' title='Have a question for our team?' primaryLabel='Book Consultation' />
    </>
  )
}
