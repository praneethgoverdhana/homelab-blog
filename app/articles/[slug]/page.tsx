import { getArticleBySlug, getArticleSlugs } from '@/lib/articles';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug);
  
  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: `${article.title} | EH`,
    description: article.description,
    keywords: article.tags,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen relative">
      {/* Scanline effect */}
      <div className="scanline" />

      {/* Header */}
      <header className="border-b border-[#2a2a2d] bg-[#0a0a0b]/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="w-10 h-10 border border-[#ff6b35] flex items-center justify-center group-hover:bg-[#ff6b35] transition-all">
                <span className="text-[#ff6b35] group-hover:text-[#0a0a0b] font-bold text-lg transition-colors">←</span>
              </div>
              <span className="text-sm text-[#888888] group-hover:text-[#e8e8e8] transition-colors">
                Back to Index
              </span>
            </Link>

            <span className="text-xs text-[#555555] font-mono">
              {article.slug}
            </span>
          </div>
        </div>
      </header>

      {/* Article Header */}
      <section className="border-b border-[#2a2a2d] py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-2 h-2 bg-[#ff6b35] animate-pulse" />
            <span className="text-xs text-[#ff6b35] uppercase tracking-widest">
              Article
            </span>
            <span className="text-[#555555]">//</span>
            <time className="text-xs text-[#555555] font-mono">
              {article.date}
            </time>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-[#e8e8e8] mb-6 leading-tight">
            {article.title}
          </h1>

          <p className="text-xl text-[#888888] mb-8 max-w-2xl">
            {article.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag: string) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="tech-card">
            <div 
              className="prose p-8 md:p-12"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </div>
      </article>

      {/* Article Footer / CTA */}
      <section className="border-t border-[#2a2a2d] py-16 bg-[#121214]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-xs text-[#555555] uppercase tracking-widest">//</span>
            <h3 className="text-lg font-bold text-[#e8e8e8]">Continue Reading</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Newsletter Box */}
            <div className="tech-card p-6">
              <h4 className="text-[#e8e8e8] font-bold mb-2">Enjoyed this article?</h4>
              <p className="text-[#888888] text-sm mb-4">
                Get weekly homelab tips delivered to your inbox.
              </p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="flex-1"
                />
                <button type="submit" className="tech-button py-2 px-4 text-xs">
                  →
                </button>
              </form>
            </div>

            {/* Share Box */}
            <div className="tech-card p-6">
              <h4 className="text-[#e8e8e8] font-bold mb-2">Share this guide</h4>
              <p className="text-[#888888] text-sm mb-4">
                Help others discover efficient homelab setups.
              </p>
              <div className="flex gap-3">
                {['Twitter', 'Reddit', 'Copy Link'].map((action) => (
                  <button
                    key={action}
                    className="px-3 py-2 border border-[#2a2a2d] text-[#888888] text-xs uppercase tracking-widest hover:border-[#ff6b35] hover:text-[#ff6b35] transition-colors"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          </div>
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
              <Link href="/" className="hover:text-[#ff6b35]">Index</Link>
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