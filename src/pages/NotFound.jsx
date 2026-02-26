import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-24 h-24 bg-navy-900 rounded-3xl flex items-center justify-center text-gold-400 text-5xl font-serif font-black mb-8">
        S
      </div>
      <h1 className="font-serif font-black text-6xl text-slate-900 dark:text-white mb-4">404</h1>
      <p className="text-xl text-slate-500 dark:text-slate-400 mb-8">This page doesn't exist or has been moved.</p>
      <Link
        to="/"
        className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold px-8 py-3 rounded-xl transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}
