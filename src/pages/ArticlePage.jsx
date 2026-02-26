import { useParams, Link, Navigate } from 'react-router-dom'
import { getArticleBySlug, getRelatedArticles, CATEGORIES } from '../data/articles'
import { ArticleCard } from '../components/ArticleCard'
import Breadcrumb from '../components/Breadcrumb'
import Newsletter from '../components/Newsletter'

const categoryColor = (id) => CATEGORIES.find(c => c.id === id)?.color ?? 'bg-slate-600'
const categoryLabel = (id) => CATEGORIES.find(c => c.id === id)?.label ?? id

function renderMarkdown(text) {
  const lines = text.trim().split('\n')
  const elements = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="font-serif font-bold text-2xl text-slate-900 dark:text-white mt-10 mb-4">
          {line.slice(3)}
        </h2>
      )
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="font-serif font-bold text-xl text-slate-800 dark:text-slate-100 mt-7 mb-3">
          {line.slice(4)}
        </h3>
      )
    } else if (line.startsWith('#### ')) {
      elements.push(
        <h4 key={i} className="font-semibold text-base text-slate-800 dark:text-slate-200 mt-5 mb-2">
          {line.slice(5)}
        </h4>
      )
    } else if (line.startsWith('**') && line.endsWith('**') && line.length > 4) {
      elements.push(
        <p key={i} className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
          {line.slice(2, -2)}
        </p>
      )
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      // Collect consecutive list items
      const items = []
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) {
        items.push(lines[i].slice(2))
        i++
      }
      elements.push(
        <ul key={`ul-${elements.length}`} className="list-disc list-inside space-y-1.5 mb-4 text-slate-600 dark:text-slate-400">
          {items.map((item, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
          ))}
        </ul>
      )
      continue
    } else if (/^\d+\. /.test(line)) {
      const items = []
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\. /, ''))
        i++
      }
      elements.push(
        <ol key={`ol-${elements.length}`} className="list-decimal list-inside space-y-1.5 mb-4 text-slate-600 dark:text-slate-400">
          {items.map((item, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
          ))}
        </ol>
      )
      continue
    } else if (line.startsWith('|')) {
      // Table
      const rows = []
      while (i < lines.length && lines[i].startsWith('|')) {
        if (!lines[i].includes('---')) {
          rows.push(lines[i].split('|').filter(c => c.trim()).map(c => c.trim()))
        }
        i++
      }
      if (rows.length > 0) {
        elements.push(
          <div key={`table-${elements.length}`} className="overflow-x-auto mb-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy-900 text-white">
                  {rows[0].map((cell, j) => (
                    <th key={j} className="px-4 py-2 text-left font-semibold">{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(1).map((row, ri) => (
                  <tr key={ri} className={ri % 2 === 0 ? 'bg-slate-50 dark:bg-navy-800' : 'bg-white dark:bg-navy-900'}>
                    {row.map((cell, j) => (
                      <td key={j} className="px-4 py-2 text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-navy-800">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }
      continue
    } else if (line.trim() === '') {
      // skip empty
    } else {
      elements.push(
        <p key={i} className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4"
          dangerouslySetInnerHTML={{ __html: formatInline(line) }} />
      )
    }
    i++
  }
  return elements
}

function formatInline(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-slate-800 dark:text-slate-200">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-slate-100 dark:bg-navy-800 px-1.5 py-0.5 rounded text-sm font-mono text-gold-700 dark:text-gold-400">$1</code>')
}

export default function ArticlePage() {
  const { slug } = useParams()
  const article = getArticleBySlug(slug)

  if (!article) {
    return <Navigate to="/404" replace />
  }

  const related = getRelatedArticles(article, 3)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumb crumbs={[
        { label: 'Home', href: '/' },
        { label: categoryLabel(article.category), href: `/category/${article.category}` },
        { label: article.title },
      ]} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Article */}
        <article className="lg:col-span-2">
          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className={`text-white text-xs font-semibold px-3 py-1 rounded-full ${categoryColor(article.category)}`}>
              {categoryLabel(article.category)}
            </span>
            <span className="text-slate-500 dark:text-slate-400 text-sm">{article.readTime} read</span>
            <time className="text-slate-500 dark:text-slate-400 text-sm">
              {new Date(article.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </time>
          </div>

          {/* Title */}
          <h1 className="font-serif font-black text-3xl md:text-4xl text-slate-900 dark:text-white leading-tight mb-6">
            {article.title}
          </h1>

          {/* Excerpt */}
          <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed border-l-4 border-gold-500 pl-5 mb-8 italic">
            {article.excerpt}
          </p>

          {/* Author */}
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-slate-200 dark:border-navy-700">
            <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 font-bold">
              {article.authorAvatar}
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white text-sm">{article.author}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Senior Editor, The Smart Shield</div>
            </div>
          </div>

          {/* Hero image */}
          <div className="rounded-2xl overflow-hidden mb-10 shadow-lg">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-72 md:h-96 object-cover"
              onError={e => { e.target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80' }}
            />
          </div>

          {/* Body */}
          <div className="prose-content">
            {renderMarkdown(article.content)}
          </div>

          {/* Tags */}
          <div className="mt-10 pt-8 border-t border-slate-200 dark:border-navy-700">
            <div className="flex flex-wrap gap-2">
              {article.tags.map(tag => (
                <span key={tag} className="bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400 text-xs px-3 py-1.5 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Share */}
          <div className="mt-8 flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Share:</span>
            {['Twitter', 'Facebook', 'LinkedIn', 'Copy Link'].map(platform => (
              <button
                key={platform}
                onClick={() => {
                  if (platform === 'Copy Link') {
                    navigator.clipboard?.writeText(window.location.href)
                  }
                }}
                className="text-xs bg-slate-100 dark:bg-navy-800 hover:bg-gold-100 dark:hover:bg-navy-700 text-slate-600 dark:text-slate-400 hover:text-gold-700 dark:hover:text-gold-400 px-3 py-1.5 rounded-full transition-colors"
              >
                {platform}
              </button>
            ))}
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-8">
          {/* Author bio */}
          <div className="bg-slate-50 dark:bg-navy-800 rounded-2xl p-6 border border-slate-100 dark:border-navy-700">
            <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-4">About the Author</h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 font-bold text-lg">
                {article.authorAvatar}
              </div>
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">{article.author}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Senior Editor</div>
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              A security technology expert with over 8 years of experience testing and reviewing home security products.
            </p>
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <div className="bg-white dark:bg-navy-800 rounded-2xl p-6 border border-slate-100 dark:border-navy-700">
              <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-5 pb-3 border-b border-slate-200 dark:border-navy-700">
                Related Articles
              </h3>
              <div className="space-y-5">
                {related.map(rel => (
                  <div key={rel.id}>
                    <Link to={`/article/${rel.slug}`} className="group">
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="w-full h-32 object-cover rounded-xl mb-2 group-hover:opacity-90 transition-opacity"
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80' }}
                      />
                      <h4 className="font-serif font-semibold text-sm text-slate-800 dark:text-slate-100 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors leading-snug">
                        {rel.title}
                      </h4>
                    </Link>
                    <time className="text-xs text-slate-400 dark:text-slate-500 block mt-1">
                      {new Date(rel.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </time>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Related articles grid */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif font-bold text-2xl text-slate-900 dark:text-white mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      <Newsletter />
    </div>
  )
}
