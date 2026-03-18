# Power Efficient Homelab Blog

A Next.js blog focused on Unraid, self-hosting, and power-efficient homelabs.

Built with Next.js 14, TypeScript, Tailwind CSS, and Markdown.

## Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## Deployment

### Cloudflare Pages (Recommended)

See [CLOUDFLARE_DEPLOY.md](CLOUDFLARE_DEPLOY.md) for detailed instructions.

**Quick deploy:**
```bash
./deploy.sh
```

## Writing Articles

1. Create new file in `content/articles/`
2. Add frontmatter:
```yaml
---
title: "Your Article Title"
date: "2024-03-18"
description: "SEO description"
tags: ["unraid", "tutorial"]
---
```
3. Write content in Markdown
4. Push to deploy

## Project Structure

- `app/` - Next.js app router
- `content/articles/` - Markdown articles
- `lib/articles.ts` - Article fetching logic
- `public/` - Static assets
- `dist/` - Build output (for Cloudflare Pages)

## Features

- ✅ Static Site Generation (SSG)
- ✅ SEO optimized
- ✅ Tag system
- ✅ Newsletter forms
- ✅ Mobile responsive
- ✅ XML sitemap
- ✅ robots.txt

## License

MIT