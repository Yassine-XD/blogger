import { useSearchParams } from 'react-router-dom'
import { articles } from '../data/articles'
import { ArticleCard } from '../components/ArticleCard'
import Breadcrumb from '../components/Breadcrumb'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  const results = query.trim()
    ? articles.filter(a =>
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        a.tags.some(t => t.toLowerCase().includes(query.toLowerCase())) ||
        a.content.toLowerCase().includes(query.toLowerCase())
      )
    : []

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumb crumbs={[
        { label: 'Home', href: '/' },
        { label: `Search: "${query}"` },
      ]} />

      <h1 className="font-serif font-bold text-3xl text-slate-900 dark:text-white mb-2">
        {results.length > 0 ? `Results for "${query}"` : `No results for "${query}"`}
      </h1>
      <p className="text-slate-500 dark:text-slate-400 mb-8">
        {results.length} article{results.length !== 1 ? 's' : ''} found
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-slate-500 dark:text-slate-400">
          <p className="text-lg mb-2">Try a different search term.</p>
          <p className="text-sm">Popular searches: cameras, smart locks, alarm systems, buying guide</p>
        </div>
      )}
    </div>
  )
}
