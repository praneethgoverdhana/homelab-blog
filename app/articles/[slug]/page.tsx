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
    title: `${article.title} | Efficient Homelab`,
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
    <div className="min-h-screen bg-[#fafafa]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#e5e5e5]">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-sm text-[#525252] hover:text-[#171717] transition-colors flex items-center gap-2">
              ← Back
            </Link>
            <span className="text-sm text-[#a3a3a3]">
              {article.slug}
            </span>
          </div>
        </div>
      </header>

      {/* Article Header */}
      <section className="pt-12 pb-8">
        <div className="max-w-3xl mx-auto px-6">
          <div className="flex flex-wrap gap-2 mb-6">
            {article.tags.map((tag: string) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl font-semibold text-[#171717] tracking-tight mb-4">
            {article.title}
          </h1>

          <p className="text-lg text-[#525252] mb-4">
            {article.description}
          </p>

          <time className="text-sm text-[#a3a3a3]">
            {new Date(article.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </div>
      </section>

      {/* Article Content */}
      <article className="pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-2xl border border-[#e5e5e5] p-8 md:p-10">
            <div 
              className="prose"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </div>
      </article>

      {/* Footer CTA */}
      <section className="py-12 border-t border-[#e5e5e5]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#f5f5f5] rounded-xl p-6">
              <h3 className="font-semibold text-[#171717] mb-2">Enjoyed this article?</h3>
              <p className="text-sm text-[#525252] mb-4">
                Get weekly homelab tips delivered to your inbox.
              </p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="flex-1"
                />
                <button type="submit" className="btn-primary">
                  Subscribe
                </button>
              </form>
            </div>

            <div className="bg-[#f5f5f5] rounded-xl p-6">
              <h3 className="font-semibold text-[#171717] mb-2">Share this guide</h3>
              <p className="text-sm text-[#525252] mb-4">
                Help others discover efficient homelab setups.
              </p>
              <div className="flex gap-2">
                {['Twitter', 'Reddit', 'Copy'].map((action) => (
                  <button
                    key={action}
                    className="px-4 py-2 text-sm font-medium text-[#525252] bg-white border border-[#e5e5e5] rounded-lg hover:border-[#a3a3a3] transition-colors"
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
      <footer className="py-8 border-t border-[#e5e5e5]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#737373]">
              © 2024 Efficient Homelab
            </p>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sm text-[#737373] hover:text-[#171717]">
                Home
              </Link>
              <Link href="#" className="text-sm text-[#737373] hover:text-[#171717]">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}