# Deployment Guide

## Free Hosting Options

### Option 1: Vercel (Recommended - Free Forever)

**Step 1: Install Vercel CLI**
```bash
npm i -g vercel
```

**Step 2: Deploy**
```bash
vercel
```

Follow the prompts:
- Login with GitHub/Google
- Confirm project settings
- Vercel builds and deploys automatically

**Your site will be live at:** `https://your-project-name.vercel.app`

**Custom Domain (Free):**
1. Buy domain from Porkbun (~$9/year) or Cloudflare
2. Add domain in Vercel dashboard
3. Update DNS records as instructed

---

### Option 2: Cloudflare Pages (Free)

**Step 1: Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/homelab-blog.git
git push -u origin main
```

**Step 2: Connect to Cloudflare**
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Click "Pages" → "Create a project"
3. Connect your GitHub repo
4. Build settings:
   - Build command: `npm run build`
   - Build output: `dist`
5. Click "Save and Deploy"

---

### Option 3: Netlify (Free)

**Drag & Drop Method:**
1. Run `npm run build` locally
2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist` folder to deploy

**Git Method:**
1. Push to GitHub (see above)
2. Connect repo in Netlify dashboard
3. Build settings auto-detected

---

## Adding New Articles

1. Create `.md` file in `content/articles/`
2. Add frontmatter:
```yaml
---
title: "Your Article Title"
date: "2024-03-18"
description: "Brief description for SEO"
tags: ["unraid", "tutorial"]
---
```
3. Write content in Markdown
4. Commit and push
5. Vercel auto-deploys!

---

## Monetization Setup

### Amazon Associates
1. Sign up at [affiliate-program.amazon.com](https://affiliate-program.amazon.com)
2. Get your tracking ID
3. Add affiliate links to articles
4. Commission: 1-10% depending on category

### Display Ads (Later)
Once you have traffic:
1. **Ezoic** - No minimum traffic, easy setup
2. **Mediavine** - Requires 50k sessions/month
3. **AdThrive** - Requires 100k pageviews/month

### Newsletter (Buttondown - Free up to 100 subscribers)
1. Sign up at [buttondown.email](https://buttondown.email)
2. Add signup form to site
3. Monetize via sponsorships later

---

## SEO Checklist

- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Set up Google Analytics 4
- [ ] Create social media accounts (Twitter/X, Reddit)
- [ ] Share first articles on r/homelab, r/unraid

---

## Content Calendar (First 90 Days)

**Week 1-2:** Publish 5 articles
**Week 3-4:** Publish 5 articles + promote on Reddit
**Month 2:** 8 articles + start newsletter
**Month 3:** 8 articles + apply for Ezoic

Target: 26 articles in 90 days = ~$200-400/month potential

---

## Costs Summary

| Item | Cost |
|------|------|
| Domain | $9-12/year |
| Hosting | $0 (Vercel) |
| Email (Buttondown) | $0 (first 100 subs) |
| **Total Year 1** | **~$10** |

---

## Next Steps

1. Deploy to Vercel now
2. Buy domain (optional but recommended)
3. Write 2 more articles this week
4. Submit to Google Search Console
5. Share on Reddit r/homelab

**Ready to deploy?** Run `vercel` now!