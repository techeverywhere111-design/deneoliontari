import { useEffect, useState } from 'react'
import { Link } from '../router'
import Icon from './Icon'

const STORAGE_KEY = 'dlc-cookie-preferences'

function readPreferences() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

function writePreferences(preferences) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
  } catch {
    return null
  }
  return preferences
}

export default function CookieConsent() {
  const [preferences, setPreferences] = useState(() => readPreferences())
  const [managing, setManaging] = useState(false)
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false)

  useEffect(() => {
    const openPreferences = () => {
      const stored = readPreferences()
      setAnalyticsAllowed(Boolean(stored?.analytics))
      setManaging(true)
      setPreferences(null)
    }

    window.addEventListener('dlc:open-cookie-preferences', openPreferences)
    return () => window.removeEventListener('dlc:open-cookie-preferences', openPreferences)
  }, [])

  const savePreferences = (analytics) => {
    const nextPreferences = {
      necessary: true,
      analytics,
      savedAt: new Date().toISOString(),
    }

    setAnalyticsAllowed(analytics)
    setManaging(false)
    setPreferences(writePreferences(nextPreferences) || nextPreferences)
  }

  if (preferences) return null

  return (
    <aside className='cookie-consent' role='region' aria-label='Cookie consent'>
      <div className='cookie-consent-copy'>
        <span className='cookie-consent-icon'><Icon name='shield' size={24} /></span>
        <div>
          <strong>We Value Your Privacy</strong>
          <p>Deneo Liontari Consult Ltd uses strictly necessary cookies to keep our website secure and functional. With your permission, we would also like to use optional analytics cookies to improve your browsing experience. Non-essential cookies remain disabled unless you opt in. Read our <Link to='/privacy-policy'>Privacy Policy</Link> and <Link to='/cookie-policy'>Cookie Policy</Link> for details.</p>
        </div>
      </div>

      {managing ? (
        <div className='cookie-consent-preferences'>
          <label>
            <input type='checkbox' checked={analyticsAllowed} onChange={(event) => setAnalyticsAllowed(event.target.checked)} />
            <span><strong>Optional analytics cookies</strong><small>Help us improve your browsing experience.</small></span>
          </label>
          <div className='cookie-consent-actions'>
            <button type='button' className='cookie-button cookie-button--primary' onClick={() => savePreferences(analyticsAllowed)}>Save Preferences</button>
            <button type='button' className='cookie-button' onClick={() => { setManaging(false); setPreferences(readPreferences()) }}>Back</button>
          </div>
        </div>
      ) : (
        <div className='cookie-consent-actions'>
          <button type='button' className='cookie-button cookie-button--primary' onClick={() => savePreferences(true)}>Accept All</button>
          <button type='button' className='cookie-button' onClick={() => savePreferences(false)}>Reject Non-Essential</button>
          <button type='button' className='cookie-button' onClick={() => setManaging(true)}>Manage Preferences</button>
        </div>
      )}
    </aside>
  )
}
