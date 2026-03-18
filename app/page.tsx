import { getAllArticles } from '@/lib/articles';
import Link from 'next/link';

export default function Home() {
  const articles = getAllArticles();

  return (
    <div className="min-h-screen relative">
      {/* Scanline effect */}
      <div className="scanline" />
      
      {/* Header */}
      <header className="border-b border-[#2a2a2d] bg-[#0a0a0b]/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 border border-[#ff6b35] flex items-center justify-center">
                <span className="text-[#ff6b35] font-bold text-lg">EH</span>
              </div>
              <div>
                <h1 className="font-bold text-lg tracking-tight text-[#e8e8e8]">
                  EFFICIENT HOMELAB
                </h1>
                <p className="text-[10px] text-[#555555] uppercase tracking-widest">
                  Unraid · Self-Hosting · Power Optimization
                </p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-sm text-[#888888] hover:text-[#ff6b35] transition-colors">
                _index
              </Link>
              <Link href="#articles" className="text-sm text-[#888888] hover:text-[#ff6b35] transition-colors">
                _articles
              </Link>
              <Link href="#about" className="text-sm text-[#888888] hover:text-[#ff6b35] transition-colors">
                _about
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-[#2a2a2d] relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 bg-[#ff6b35] animate-pulse" />
                <span className="text-xs text-[#ff6b35] uppercase tracking-widest">System Online</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-[1.1]">
                Build a{' '}
                <span className="text-[#ff6b35]">Power-Efficient</span>
                <br />
                Homelab
              </h2>
              <p className="text-[#888888] text-lg mb-8 max-w-lg leading-relaxed">
                Server-grade performance without the server-grade power bill. 
                Comprehensive guides for Unraid, self-hosting, and energy-conscious infrastructure.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="#articles" className="tech-button">
                  Browse Articles →
                </Link>
                <Link href="/articles/unraid-7-setup-guide" className="px-6 py-3 border border-[#2a2a2d] text-[#888888] hover:border-[#ff6b35] hover:text-[#ff6b35] transition-all text-sm uppercase tracking-widest">
                  Start Here
                </Link>
              </div>
            </div>
            <div className="relative">
              {/* ASCII-style decoration */}
              <div className="font-mono text-[10px] text-[#555555] leading-tight opacity-60">
                <pre className="whitespace-pre">
{`┌─────────────────────────────────────────┐
│  SYSTEM: homelab-server-01              │
│  STATUS: OPERATIONAL                    │
│  UPTIME: 99.9%                          │
│                                         │
│  CPU: Intel i3-12100T @ 2.2GHz          │
│  RAM: 32GB DDR4-3200                    │
│  POWER: 45W idle / 85W peak             │
│                                         │
│  ARRAY: 4x8TB + 1x8TB parity            │
│  CACHE: 1TB NVMe                        │
│  DOCKER: 12 containers active            │
│                                         │
│  SERVICES:                              │
│    ✓ Plex                                │
│    ✓ Nextcloud                           │
│    ✓ Immich                              │
│    ✓ Home Assistant                      │
│    ✓ WireGuard                           │
│                                         │
└─────────────────────────────────────────┘`}
                </pre>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-[#ff6b35] opacity-20" />
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full border-l border-[#2a2a2d] opacity-50 pointer-events-none" />
      </section>

      {/* Stats Bar */}
      <div className="border-b border-[#2a2a2d] bg-[#121214]">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-8 text-xs uppercase tracking-widest text-[#555555]">
            <span>Articles: {articles.length}</span>
            <span>Est. Power Savings: 60-80%</span>
            <span>Last Update: {new Date().toISOString().split('T')[0]}</span>
            <span className="text-[#ff6b35]">Status: Online</span>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <section className="py-16 border-b border-[#2a2a2d]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-xs text-[#555555] uppercase tracking-widest">//</span>
            <h3 className="text-sm uppercase tracking-widest text-[#888888]">Categories</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '◈', name: 'Unraid', desc: 'Setup & Optimization', count: '3 articles' },
              { icon: '◉', name: 'Power Efficiency', desc: 'Low-Wattage Builds', count: '2 articles' },
              { icon: '◆', name: 'Self-Hosting', desc: 'Apps & Services', count: '4 articles' },
              { icon: '◎', name: 'Mini PCs', desc: 'ThinkCentre & OptiPlex', count: '2 articles' },
            ].map((cat) => (
              <Link key={cat.name} href={`/tags/${cat.name.toLowerCase().replace(' ', '-')}`}>
                <div className="tech-card p-6 group cursor-pointer h-full">
                  <div className="text-3xl text-[#ff6b35] mb-4 font-mono">{cat.icon}</div>
                  <h4 className="text-[#e8e8e8] font-bold mb-2 group-hover:text-[#ff6b35] transition-colors">
                    {cat.name}
                  </h4>
                  <p className="text-[#555555] text-sm mb-3">{cat.desc}</p>
                  <span className="text-xs text-[#555555] font-mono">{cat.count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section id="articles" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#555555] uppercase tracking-widest">//</span>
              <h3 className="text-2xl font-bold text-[#e8e8e8]">Latest Articles</h3>
            </div>
            <span className="text-xs text-[#555555] uppercase tracking-widest">
              Total: {articles.length}
            </span>
          </div>

          <div className="space-y-6">
            {articles.length > 0 ? (
              articles.map((article, index) => (
                <article key={article.id} className="tech-card group">
                  <Link href={`/articles/${article.slug}`}>
                    <div className="p-6 md:p-8">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div className="flex items-center gap-4">
                          <span className="text-[#555555] font-mono text-sm">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <div className="flex gap-2">
                            {article.tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <time className="text-xs text-[#555555] font-mono">
                          {article.date}
                        </time>
                      </div>
                      <h4 className="text-xl md:text-2xl font-bold text-[#e8e8e8] mb-3 group-hover:text-[#ff6b35] transition-colors">
                        {article.title}
                      </h4>
                      <p className="text-[#888888] mb-4 max-w-3xl">
                        {article.description}
                      </p>
                      <div className="flex items-center gap-2 text-[#ff6b35] text-sm group-hover:gap-4 transition-all">
                        <span>Read Article</span>
                        <span>→</span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))
            ) : (
              <div className="tech-card p-12 text-center">
                <p className="text-[#555555] mb-4">No articles published yet.</p>
                <p className="text-[#888888] text-sm">Check back soon for new content.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 border-t border-[#2a2a2d] bg-[#121214]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-2 h-2 bg-[#ff6b35]" />
            <span className="text-xs text-[#ff6b35] uppercase tracking-widest">Newsletter</span>
          </div>
          <h3 className="text-2xl font-bold text-[#e8e8e8] mb-4">
            Get Weekly Homelab Updates
          </h3>
          <p className="text-[#888888] mb-8">
            No spam. Just practical guides, power optimization tips, and self-hosting tutorials.
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1"
            />
            <button type="submit" className="tech-button">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2a2a2d] py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#555555]">© 2024</span>
              <span className="text-xs text-[#888888]">Efficient Homelab</span>
            </div>
            <div className="flex items-center gap-6 text-xs text-[#555555]">
              <Link href="#" className="hover:text-[#ff6b35]">Privacy</Link>
              <Link href="#" className="hover:text-[#ff6b35]">Contact</Link>
              <span className="font-mono text-[#ff6b35]">v1.0.0</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}