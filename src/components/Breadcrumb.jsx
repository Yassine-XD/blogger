import { Link } from 'react-router-dom'

export default function Breadcrumb({ crumbs }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6">
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-slate-300 dark:text-slate-600">/</span>}
          {crumb.href ? (
            <Link to={crumb.href} className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-slate-700 dark:text-slate-200 font-medium">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
