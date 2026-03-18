import { getAllArticles } from '@/lib/articles';
import Link from 'next/link';

export default function Home() {
  const articles = getAllArticles();

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#e5e5e5]">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-lg font-semibold text-[#171717] tracking-tight">
              Efficient Homelab
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/" className="text-sm text-[#525252] hover:text-[#171717] transition-colors">
                Home
              </Link>
              <Link href="#articles" className="text-sm text-[#525252] hover:text-[#171717] transition-colors">
                Articles
              </Link>
              <Link href="#about" className="text-sm text-[#525252] hover:text-[#171717] transition-colors">
                About
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-semibold text-[#171717] tracking-tight mb-6 text-balance">
            Build a power-efficient homelab
          </h1>
          <p className="text-lg text-[#525252] mb-8 max-w-2xl leading-relaxed">
            Practical guides for Unraid, self-hosting, and energy-conscious infrastructure. 
            Server-grade performance without the server-grade power bill.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="#articles" className="btn-primary">
              Browse articles
            </Link>
            <Link href="/articles/unraid-7-setup-guide" className="btn-secondary">
              Start here →
            </Link>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="py-12 border-t border-[#e5e5e5]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-sm font-medium text-[#737373] uppercase tracking-wider mb-6">
            Topics
          </h2>
          <div className="flex flex-wrap gap-2">
            {['Unraid', 'Power Efficiency', 'Self-Hosting', 'Mini PCs', 'Docker', 'Networking'].map((topic) => (
              <Link key={topic} href={`/tags/${topic.toLowerCase().replace(' ', '-')}`}>
                <span className="tag">
                  {topic}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section id="articles" className="py-12 border-t border-[#e5e5e5]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-sm font-medium text-[#737373] uppercase tracking-wider">
              Latest Articles
            </h2>
            <span className="text-sm text-[#a3a3a3]">
              {articles.length} total
            </span>
          </div>

          <div className="space-y-4">
            {articles.length > 0 ? (
              articles.map((article) => (
                <article key={article.id} className="article-card">
                  <Link href={`/articles/${article.slug}`}>
                    <div className="p-6">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {article.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="text-xs font-medium text-[#737373]">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-xl font-semibold text-[#171717] mb-2 group-hover:text-[#525252] transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-[#525252] text-sm mb-3 line-clamp-2">
                        {article.description}
                      </p>
                      <time className="text-xs text-[#a3a3a3]">
                        {new Date(article.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                    </div>
                  </Link>
                </article>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-[#737373]">No articles yet. Check back soon.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 border-t border-[#e5e5e5]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-[#f5f5f5] rounded-2xl p-8 md:p-10">
            <h2 className="text-xl font-semibold text-[#171717] mb-2">
              Stay updated
            </h2>
            <p className="text-[#525252] mb-6">
              Get weekly homelab tips and guides delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-[#e5e5e5]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#737373]">
              © 2024 Efficient Homelab
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-sm text-[#737373] hover:text-[#171717]">
                Privacy
              </Link>
              <Link href="#" className="text-sm text-[#737373] hover:text-[#171717]">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}