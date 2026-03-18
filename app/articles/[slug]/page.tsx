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
    title: `${article.title} | Power Efficient Homelab`,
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
    <div className="min-h-screen bg-slate-50">
      <header className="bg-slate-900 text-white py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-slate-300 hover:text-white flex items-center gap-2">
            ← Back to Home
          </Link>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-8 sm:p-12 border-b border-slate-100">
            <div className="flex flex-wrap gap-2 mb-4">
              {article.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              {article.title}
            </h1>

            <p className="text-xl text-slate-600 mb-4">{article.description}</p>

            <div className="flex items-center text-slate-500">
              <span>Published on </span>
              <time className="ml-1">
                {new Date(article.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>
          </div>

          <div 
            className="p-8 sm:p-12 prose prose-slate max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="p-8 sm:p-12 border-t border-slate-100 bg-slate-50">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Enjoyed this article?</h3>
            <p className="text-slate-600 mb-6">
              Subscribe to get weekly homelab tips and Unraid guides delivered to your inbox.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </article>

      <footer className="bg-slate-100 border-t border-slate-200 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-600">© 2024 Power Efficient Homelab. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}