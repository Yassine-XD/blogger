import { Link } from 'react-router-dom'
import { getRecentArticles } from '../data/articles'

export default function NewsTicker() {
  const recent = getRecentArticles(10)
  // duplicate for seamless loop
  const items = [...recent, ...recent]

  return (
    <div className="bg-navy-900 text-white border-b border-navy-800 overflow-hidden">
      <div className="flex items-stretch">
        <div className="bg-gold-500 text-navy-900 font-bold text-xs px-4 flex items-center shrink-0 uppercase tracking-wider">
          Latest
        </div>
        <div className="flex-1 overflow-hidden py-2">
          <div className="animate-ticker flex gap-12 whitespace-nowrap">
            {items.map((a, i) => (
              <Link
                key={`${a.id}-${i}`}
                to={`/article/${a.slug}`}
                className="text-sm text-slate-300 hover:text-gold-400 transition-colors shrink-0"
              >
                {a.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
