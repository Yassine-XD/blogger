import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/articles'

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gold-500 rounded-lg flex items-center justify-center text-navy-900 font-bold text-lg font-serif">
                S
              </div>
              <div>
                <div className="font-serif font-bold text-white text-lg leading-none">The Smart Shield</div>
                <div className="text-gold-500 text-xs tracking-widest uppercase">Your Trusted Guide</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Expert reviews, unbiased buying guides, and real-world testing for home security and smart protection.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Categories</h4>
            <ul className="space-y-2">
              {CATEGORIES.map(cat => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.id}`}
                    className="text-sm hover:text-gold-400 transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-gold-400 transition-colors">About Us</Link></li>
              <li><Link to="/editorial-policy" className="hover:text-gold-400 transition-colors">Editorial Policy</Link></li>
              <li><Link to="/affiliate-disclosure" className="hover:text-gold-400 transition-colors">Affiliate Disclosure</Link></li>
              <li><Link to="/contact" className="hover:text-gold-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Stay Updated</h4>
            <p className="text-sm mb-4">Get the latest security reviews and buying guides in your inbox.</p>
            <form className="flex flex-col gap-2" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-navy-800 text-white placeholder-slate-500 rounded-lg px-3 py-2 text-sm border border-navy-700 focus:outline-none focus:border-gold-500"
              />
              <button
                type="submit"
                className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold rounded-lg px-3 py-2 text-sm transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-navy-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} The Smart Shield. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-gold-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold-400 transition-colors">Terms of Use</Link>
            <Link to="/sitemap" className="hover:text-gold-400 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
