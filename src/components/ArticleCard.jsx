import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/articles'

const categoryColor = (id) => CATEGORIES.find(c => c.id === id)?.color ?? 'bg-slate-600'
const categoryLabel = (id) => CATEGORIES.find(c => c.id === id)?.label ?? id

export function ArticleCard({ article }) {
  return (
    <article className="bg-white dark:bg-navy-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group border border-slate-100 dark:border-navy-700">
      <Link to={`/article/${article.slug}`} className="block overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80' }}
        />
      </Link>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-white text-xs font-semibold px-2 py-0.5 rounded-full ${categoryColor(article.category)}`}>
            {categoryLabel(article.category)}
          </span>
          <span className="text-slate-400 dark:text-slate-500 text-xs">{article.readTime} read</span>
        </div>
        <Link to={`/article/${article.slug}`}>
          <h3 className="font-serif font-bold text-lg leading-snug text-slate-900 dark:text-white mb-2 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors line-clamp-2">
            {article.title}
          </h3>
        </Link>
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed line-clamp-2 mb-4">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 text-xs font-bold">
              {article.authorAvatar}
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">{article.author}</span>
          </div>
          <time className="text-xs text-slate-400 dark:text-slate-500">
            {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </time>
        </div>
      </div>
    </article>
  )
}

export function ArticleCardHorizontal({ article }) {
  return (
    <article className="flex gap-4 group">
      <Link to={`/article/${article.slug}`} className="shrink-0">
        <img
          src={article.image}
          alt={article.title}
          className="w-24 h-20 object-cover rounded-xl group-hover:opacity-90 transition-opacity"
          loading="lazy"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80' }}
        />
      </Link>
      <div className="flex-1 min-w-0">
        <span className={`text-white text-xs font-semibold px-2 py-0.5 rounded-full ${categoryColor(article.category)}`}>
          {categoryLabel(article.category)}
        </span>
        <Link to={`/article/${article.slug}`}>
          <h4 className="font-serif font-semibold text-sm leading-snug text-slate-800 dark:text-slate-100 mt-1 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors line-clamp-2">
            {article.title}
          </h4>
        </Link>
        <time className="text-xs text-slate-400 dark:text-slate-500 mt-1 block">
          {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </time>
      </div>
    </article>
  )
}

export function ArticleCardFeatured({ article }) {
  return (
    <article className="relative rounded-2xl overflow-hidden shadow-xl group h-[420px]">
      <Link to={`/article/${article.slug}`} className="block h-full">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="eager"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className={`text-white text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColor(article.category)}`}>
              {categoryLabel(article.category)}
            </span>
            <span className="text-white/70 text-xs bg-white/10 px-2 py-0.5 rounded-full">Featured</span>
          </div>
          <h2 className="font-serif font-bold text-2xl leading-tight text-white mb-2 group-hover:text-gold-300 transition-colors">
            {article.title}
          </h2>
          <p className="text-white/80 text-sm line-clamp-2 mb-3">{article.excerpt}</p>
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 text-xs font-bold">
              {article.authorAvatar}
            </div>
            <span className="text-white/80 text-xs">{article.author}</span>
            <span className="text-white/50 text-xs">·</span>
            <span className="text-white/70 text-xs">{article.readTime} read</span>
          </div>
        </div>
      </Link>
    </article>
  )
}
