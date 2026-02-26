import { BrowserRouter, Routes, Route, ScrollRestoration } from 'react-router-dom'
import { useDarkMode } from './hooks/useDarkMode'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ArticlePage from './pages/ArticlePage'
import CategoryPage from './pages/CategoryPage'
import SearchPage from './pages/SearchPage'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  // BrowserRouter doesn't have ScrollRestoration, so we use this workaround
  return null
}

export default function App() {
  const [dark, setDark] = useDarkMode()

  return (
    <BrowserRouter>
      <div className={dark ? 'dark' : ''}>
        <div className="min-h-screen bg-white dark:bg-navy-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
          <Header dark={dark} setDark={setDark} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/article/:slug" element={<ArticlePage />} />
            <Route path="/category/:categoryId" element={<CategoryPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  )
}
