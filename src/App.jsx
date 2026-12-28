import { RouterProvider } from './router'
import { useRouter } from './router-utils'
import Layout from './components/Layout'
import { RevealObserver } from './components/Shared'
import { services } from './data/siteData'
import { posts } from './data/posts'
import { team } from './data/team'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import FocusPage from './pages/FocusPage'
import FocusDetailPage from './pages/FocusDetailPage'
import PeoplePage from './pages/PeoplePage'
import PersonDetailPage from './pages/PersonDetailPage'
import BlogPage from './pages/BlogPage'
import ArticlePage from './pages/ArticlePage'
import BookingPage from './pages/BookingPage'
import LegalPage from './pages/LegalPage'
import NotFoundPage from './pages/NotFoundPage'
import './App.css'

const aliases = {
  '/practice-focus': '/focus',
  '/team': '/people',
  '/insights': '/blog',
  '/privacy': '/privacy-policy',
  '/cookies': '/cookie-policy',
  '/terms': '/terms-n-conditions',
}

function resolveRoute(rawPath) {
  const pathname = aliases[rawPath] || rawPath
  if (pathname === '/') return { name: 'home', pathname }
  if (pathname === '/about') return { name: 'about', pathname }
  if (pathname === '/focus') return { name: 'focus', pathname }
  if (pathname === '/people') return { name: 'people', pathname }
  if (pathname === '/blog') return { name: 'blog', pathname }
  if (pathname === '/book-consultation') return { name: 'booking', pathname }
  if (pathname === '/contact') return { name: 'contact', pathname }
  if (pathname === '/privacy-policy') return { name: 'legal', pathname, page: 'privacy' }
  if (pathname === '/cookie-policy') return { name: 'legal', pathname, page: 'cookies' }
  if (pathname === '/terms-n-conditions') return { name: 'legal', pathname, page: 'terms' }

  const focusMatch = pathname.match(/^\/focus\/([^/]+)$/)
  if (focusMatch) {
    const slug = focusMatch[1]
    return services.some((item) => item.slug === slug)
      ? { name: 'focus-detail', pathname, slug }
      : { name: 'not-found', pathname }
  }

  const personMatch = pathname.match(/^\/people\/([^/]+)$/)
  if (personMatch) {
    const slug = personMatch[1]
    return team.some((item) => item.slug === slug)
      ? { name: 'person-detail', pathname, slug }
      : { name: 'not-found', pathname }
  }

  const articleMatch = pathname.match(/^\/blog\/([^/]+)$/)
  if (articleMatch) {
    const slug = articleMatch[1]
    return posts.some((item) => item.slug === slug)
      ? { name: 'article', pathname, slug }
      : { name: 'not-found', pathname }
  }

  return { name: 'not-found', pathname }
}

function RoutedPage() {
  const { pathname } = useRouter()
  const route = resolveRoute(pathname)

  let page
  switch (route.name) {
    case 'home': page = <HomePage />; break
    case 'about': page = <AboutPage />; break
    case 'focus': page = <FocusPage />; break
    case 'focus-detail': page = <FocusDetailPage slug={route.slug} />; break
    case 'people': page = <PeoplePage />; break
    case 'person-detail': page = <PersonDetailPage slug={route.slug} />; break
    case 'blog': page = <BlogPage />; break
    case 'article': page = <ArticlePage slug={route.slug} />; break
    case 'booking': page = <BookingPage key='booking' mode='booking' />; break
    case 'contact': page = <BookingPage key='contact' mode='contact' />; break
    case 'legal': page = <LegalPage page={route.page} />; break
    default: page = <NotFoundPage />
  }

  return (
    <Layout>
      <RevealObserver pathname={pathname} />
      {page}
    </Layout>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <RoutedPage />
    </RouterProvider>
  )
}
