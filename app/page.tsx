import { getAllArticles } from '@/lib/articles';
import Link from 'next/link';

export default function Home() {
  const articles = getAllArticles();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold">Power Efficient Homelab</h1>
          <p className="mt-2 text-slate-300 text-lg">
            Build a quiet, efficient home server with Unraid and self-hosting guides
          </p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 py-4">
            <Link href="/" className="text-blue-600 font-medium">Home</Link>
            <Link href="#articles" className="text-slate-600 hover:text-slate-900">Articles</Link>
            <Link href="#guides" className="text-slate-600 hover:text-slate-900">Guides</Link>
            <Link href="#about" className="text-slate-600 hover:text-slate-900">About</Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Section */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 sm:p-12 text-white">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Start Your Homelab Journey</h2>
            <p className="text-blue-100 text-lg mb-6 max-w-2xl">
              Learn how to build a power-efficient Unraid server. Complete setup guides, 
              hardware recommendations, and software tutorials for beginners and advanced users.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-white/20 rounded-full text-sm">Unraid Setup</span>
              <span className="px-4 py-2 bg-white/20 rounded-full text-sm">Power Efficiency</span>
              <span className="px-4 py-2 bg-white/20 rounded-full text-sm">Self-Hosting</span>
              <span className="px-4 py-2 bg-white/20 rounded-full text-sm">Mini PCs</span>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">Popular Topics</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link 
              href="/tags/unraid" 
              className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-500 transition-colors group"
            >
              <div className="text-3xl mb-3">🖥️</div>
              <h4 className="font-semibold text-slate-900 group-hover:text-blue-600">Unraid</h4>
              <p className="text-sm text-slate-600 mt-1">Setup, configuration, and optimization</p>
            </Link>

            <Link 
              href="/tags/hardware" 
              className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-500 transition-colors group"
            >
              <div className="text-3xl mb-3">⚡</div>
              <h4 className="font-semibold text-slate-900 group-hover:text-blue-600">Power Efficiency</h4>
              <p className="text-sm text-slate-600 mt-1">Low-wattage builds and optimization</p>
            </Link>

            <Link 
              href="/tags/self-hosting" 
              className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-500 transition-colors group"
            >
              <div className="text-3xl mb-3">🏠</div>
              <h4 className="font-semibold text-slate-900 group-hover:text-blue-600">Self-Hosting</h4>
              <p className="text-sm text-slate-600 mt-1">Apps, services, and alternatives</p>
            </Link>

            <Link 
              href="/tags/mini-pc" 
              className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-500 transition-colors group"
            >
              <div className="text-3xl mb-3">💻</div>
              <h4 className="font-semibold text-slate-900 group-hover:text-blue-600">Mini PCs</h4>
              <p className="text-sm text-slate-600 mt-1">ThinkCentre, OptiPlex builds</p>
            </Link>
          </div>
        </section>

        {/* Latest Articles */}
        <section id="articles" className="mb-16">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">Latest Articles</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {articles.length > 0 ? (
              articles.map((article) => (
                <article 
                  key={article.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <Link href={`/articles/${article.slug}`}>
                    <div className="p-6">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {article.tags.map(tag => (
                          <span 
                            key={tag}
                            className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h4 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-blue-600">
                        {article.title}
                      </h4>
                      <p className="text-slate-600 mb-4">{article.description}</p>
                      <div className="flex items-center text-sm text-slate-500">
                        <time>{new Date(article.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</time>
                      </div>
                    </div>
                  </Link>
                </article>
              ))
            ) : (
              <div className="col-span-2 text-center py-12 bg-white rounded-xl border border-slate-200">
                <p className="text-slate-500">No articles yet. Check back soon!</p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="bg-slate-900 rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Stay Updated</h3>
          <p className="text-slate-300 mb-6 max-w-xl mx-auto">
            Get weekly homelab tips, Unraid updates, and power-efficiency guides delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="text-slate-500 text-sm mt-4">No spam. Unsubscribe anytime.</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-slate-600">© 2024 Power Efficient Homelab. All rights reserved.</p>
            </div>
            <div className="flex gap-6">
              <Link href="#" className="text-slate-600 hover:text-slate-900">Privacy</Link>
              <Link href="#" className="text-slate-600 hover:text-slate-900">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}