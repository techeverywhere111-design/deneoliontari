import { Link } from '../router'

export function BrandMark({ className = '' }) {
  return (
    <svg className={`brand-mark ${className}`} viewBox='0 0 128 104' role='img' aria-label='DLC graduation cap and globe mark'>
      <path className='mark-gold' d='M17 17C37 2 76-2 111 15' fill='none' strokeWidth='5' strokeLinecap='round' />
      <path className='mark-gold' d='M22 91c25 11 59 10 88-8' fill='none' strokeWidth='5' strokeLinecap='round' />
      <path className='mark-ink' d='m42 8 31 11-30 14L9 21 42 8Z' />
      <path className='mark-gold' d='M20 24c-1 7-3 12-9 18' fill='none' strokeWidth='3' strokeLinecap='round' />
      <circle className='mark-gold' cx='10' cy='45' r='4' />
      <text className='mark-ink mark-letter' x='8' y='86' fontSize='58'>D</text>
      <text className='mark-ink mark-letter' x='44' y='86' fontSize='58'>L</text>
      <text className='mark-ink mark-letter' x='75' y='86' fontSize='54'>C</text>
      <circle className='mark-globe-bg mark-ink' cx='105' cy='70' r='14' />
      <circle cx='105' cy='70' r='14' fill='none' stroke='#0A2A66' strokeWidth='2.5' />
      <path className='mark-gold' d='M98 62c4-4 9-3 11 0-2 3-5 4-8 3m8 4c3 2 3 6 0 8-3-1-4-4-3-7m-4 7c-1-3 1-6 4-7' fill='none' strokeWidth='2.4' strokeLinecap='round' />
      <path d='M105 56v28M91 70h28' fill='none' stroke='rgba(255,255,255,.55)' strokeWidth='1.2' />
    </svg>
  )
}

export function BrandLogo({ light = false, compact = false }) {
  return (
    <Link to='/' className={`brand-logo ${light ? 'brand-logo--light' : ''} ${compact ? 'brand-logo--compact' : ''}`} aria-label='Deneo Liontari Consult home'>
      <BrandMark />
      <span className='brand-logo-copy'>
        <span className='brand-logo-title'>
          <span className='brand-name'>Deneo Liontari Consult</span>
          <span className='brand-legal'>(DLC) Ltd</span>
        </span>
        <span className='brand-tag'><span className='brand-tag-line' />Educational Consultancy<span className='brand-tag-line' /></span>
      </span>
    </Link>
  )
}
