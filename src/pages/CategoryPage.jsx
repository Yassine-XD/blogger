import { useParams, Navigate } from 'react-router-dom'
import { getArticlesByCategory, CATEGORIES } from '../data/articles'
import { ArticleCard } from '../components/ArticleCard'
import Breadcrumb from '../components/Breadcrumb'
import Newsletter from '../components/Newsletter'

export default function CategoryPage() {
  const { categoryId } = useParams()
  const category = CATEGORIES.find(c => c.id === categoryId)

  if (!category) {
    return <Navigate to="/404" replace />
  }

  const categoryArticles = getArticlesByCategory(categoryId)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumb crumbs={[
        { label: 'Home', href: '/' },
        { label: category.label },
      ]} />

      {/* Header */}
      <div className={`${category.color} rounded-2xl px-8 py-12 mb-10 text-white`}>
        <h1 className="font-serif font-black text-4xl md:text-5xl mb-3">{category.label}</h1>
        <p className="text-white/80 text-lg">
          {categoryArticles.length} article{categoryArticles.length !== 1 ? 's' : ''} · Expert reviews and buying guides
        </p>
      </div>

      {/* Articles grid */}
      {categoryArticles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-slate-500 dark:text-slate-400">
          <p className="text-lg">No articles in this category yet. Check back soon!</p>
        </div>
      )}

      <Newsletter />
    </div>
  )
}
