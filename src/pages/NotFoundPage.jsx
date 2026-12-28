import { Link } from '../router'
import Icon from '../components/Icon'
import { PageHero } from '../components/Shared'

export default function NotFoundPage() {
  return (
    <>
      <PageHero
        eyebrow='404'
        title='Lorem ipsum not found'
        intro='Consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.'
        crumbs={[{ label: 'Page Not Found' }]}
      />
      <section className='section not-found-section'>
        <div className='container not-found-card' data-reveal>
          <span className='not-found-number'>404</span>
          <h2>Lorem ipsum dolor sit amet.</h2>
          <p>Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum cras mattis consectetur.</p>
          <div><Link to='/' className='btn btn-primary'><Icon name='arrow-left' size={17} /> Back to Home</Link><Link to='/contact' className='btn btn-outline'>Contact Us</Link></div>
        </div>
      </section>
    </>
  )
}
