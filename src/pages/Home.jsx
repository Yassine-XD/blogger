import { Link } from 'react-router-dom'
import { ArticleCard, ArticleCardFeatured, ArticleCardHorizontal } from '../components/ArticleCard'
import Newsletter from '../components/Newsletter'
import NewsTicker from '../components/NewsTicker'
import { getFeaturedArticles, getRecentArticles, articles, CATEGORIES } from '../data/articles'

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
)

export default function Home() {
  const featured = getFeaturedArticles()
  const recent = getRecentArticles(8)
  const latest = getRecentArticles(5)

  return (
    <div>
      <NewsTicker />

      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="text-gold-500">
              <ShieldIcon />
            </div>
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-widest">Your Trusted Guide</span>
          </div>
          <h1 className="font-serif font-black text-5xl md:text-7xl leading-none mb-6">
            The Smart<br />
            <span className="text-gold-400">Shield</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Expert reviews, unbiased buying guides, and real-world security testing —
            so you can protect what matters most.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/category/buying-guides"
              className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold px-8 py-3 rounded-xl transition-colors text-sm"
            >
              Browse Buying Guides
            </Link>
            <Link
              to="/category/reviews"
              className="border border-white/30 hover:border-gold-400 hover:text-gold-400 text-white font-semibold px-8 py-3 rounded-xl transition-colors text-sm"
            >
              Latest Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* Category pills */}
      <section className="bg-slate-50 dark:bg-navy-950 border-b border-slate-200 dark:border-navy-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className={`shrink-0 ${cat.color} text-white text-xs font-semibold px-4 py-2 rounded-full hover:opacity-90 transition-opacity`}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured articles */}
        {featured.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif font-bold text-2xl text-slate-900 dark:text-white">
                Featured Stories
              </h2>
              <Link to="/category/reviews" className="text-sm text-gold-600 dark:text-gold-400 hover:underline font-medium">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((article, i) => (
                i === 0
                  ? <div key={article.id} className="md:col-span-2 lg:col-span-2"><ArticleCardFeatured article={article} /></div>
                  : <ArticleCardFeatured key={article.id} article={article} />
              ))}
            </div>
          </section>
        )}

        {/* Main content + sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main: Recent articles */}
          <main className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif font-bold text-2xl text-slate-900 dark:text-white">
                Recent Articles
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {recent.map(article => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </main>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Latest */}
            <div className="bg-slate-50 dark:bg-navy-800 rounded-2xl p-6 border border-slate-100 dark:border-navy-700">
              <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-5 pb-3 border-b border-slate-200 dark:border-navy-700">
                Latest
              </h3>
              <div className="space-y-4">
                {latest.map(article => (
                  <ArticleCardHorizontal key={article.id} article={article} />
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-navy-900 rounded-2xl p-6 text-white">
              <h3 className="font-serif font-bold text-lg mb-5">By the Numbers</h3>
              {[
                { label: 'Products Tested', value: '300+' },
                { label: 'Expert Reviewers', value: '12' },
                { label: 'Articles Published', value: `${articles.length}+` },
                { label: 'Monthly Readers', value: '180K' },
              ].map(stat => (
                <div key={stat.label} className="flex justify-between py-2 border-b border-navy-800 last:border-0">
                  <span className="text-slate-400 text-sm">{stat.label}</span>
                  <span className="font-bold text-gold-400">{stat.value}</span>
                </div>
              ))}
            </div>

            {/* Categories widget */}
            <div className="bg-white dark:bg-navy-800 rounded-2xl p-6 border border-slate-100 dark:border-navy-700">
              <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-5 pb-3 border-b border-slate-200 dark:border-navy-700">
                Topics
              </h3>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(cat => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.id}`}
                    className={`${cat.color} text-white text-xs font-semibold px-3 py-1.5 rounded-full hover:opacity-80 transition-opacity`}
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Newsletter */}
        <Newsletter />

        {/* All articles grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif font-bold text-2xl text-slate-900 dark:text-white">
              All Articles
            </h2>
            <span className="text-sm text-slate-500 dark:text-slate-400">{articles.length} articles</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
