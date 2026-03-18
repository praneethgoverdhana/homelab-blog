# Cloudflare Pages Deployment Guide

## Why Cloudflare Pages?

- ✅ **Unlimited bandwidth** (vs Vercel's 100GB/month)
- ✅ **Fastest global CDN** (300+ locations)
- ✅ **Free custom domains** with amazing DNS
- ✅ **Built-in analytics** (privacy-friendly)
- ✅ **Git integration** (auto-deploy on push)

---

## Step 1: Push to GitHub

```bash
cd /home/punter/workspace/homelab-blog

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Homelab blog"

# Create GitHub repo (do this on github.com first)
# Then add remote and push
git remote add origin https://github.com/YOUR_USERNAME/homelab-blog.git
git branch -M main
git push -u origin main
```

---

## Step 2: Connect to Cloudflare Pages

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Click **Pages** in the left sidebar
3. Click **"Create a project"**
4. Click **"Connect to Git"**
5. Authorize Cloudflare to access your GitHub
6. Select the `homelab-blog` repository
7. Click **"Begin setup"**

---

## Step 3: Configure Build Settings

**Build Settings:**

| Setting | Value |
|---------|-------|
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |

**Environment Variables (optional):**
- NODE_VERSION: 18 (or latest LTS)

Click **"Save and Deploy"**

---

## Step 4: Wait for Build

Cloudflare will:
1. Clone your repo
2. Run `npm install`
3. Run `npm run build`
4. Deploy to global CDN

**Takes ~2-3 minutes**

---

## Step 5: Custom Domain (Optional but Recommended)

### Option A: Buy Domain Through Cloudflare
1. Go to **Registrar** in Cloudflare dashboard
2. Search for domain (e.g., `efficienthomelab.com`)
3. Buy (~$9-12/year, wholesale pricing)
4. Automatically configured!

### Option B: Use Existing Domain
1. In Pages project, click **"Custom domains"**
2. Click **"Set up a custom domain"**
3. Enter your domain
4. Follow DNS instructions
5. SSL certificate auto-provisions (free)

---

## Step 6: Enable Analytics

1. In your Pages project, click **"Analytics"**
2. See real-time traffic (privacy-friendly, no cookie banner needed!)

---

## Local Development

```bash
# Start dev server
npm run dev

# Open http://localhost:3000

# Build locally to test
npm run build
# Check dist/ folder for output
```

---

## Adding New Articles Workflow

1. **Create article:**
   ```bash
   # Create new markdown file
   touch content/articles/my-new-article.md
   ```

2. **Add frontmatter:**
   ```markdown
   ---
   title: "Your Article Title"
   date: "2024-03-18"
   description: "SEO description"
   tags: ["unraid", "tutorial"]
   ---
   
   # Your content here
   ```

3. **Commit and push:**
   ```bash
   git add .
   git commit -m "Add new article: My Article"
   git push
   ```

4. **Cloudflare auto-deploys!** (takes ~2 minutes)

---

## Setting Up Custom Domain with Cloudflare Registrar

If you buy domain through Cloudflare:

1. **Buy domain:** dash.cloudflare.com → Registrar
2. **Add to Pages:**
   - Go to your Pages project
   - Click "Custom domains"
   - Enter your new domain
   - Click "Activate domain"
3. **Done!** DNS automatically configured

---

## SEO Setup Checklist

After deployment:

- [ ] Submit sitemap to [Google Search Console](https://search.google.com/search-console)
- [ ] Submit to [Bing Webmaster](https://www.bing.com/webmasters)
- [ ] Create [Google Analytics 4](https://analytics.google.com) property
- [ ] Add GA4 tracking ID to site (optional, Cloudflare analytics is better)
- [ ] Set up social media: Twitter/X, Reddit account for r/homelab

---

## Costs

| Item | Cost |
|------|------|
| Cloudflare Pages | **FREE** |
| Custom domain | $9-12/year (via Cloudflare Registrar) |
| Total Year 1 | **~$10** |

---

## Troubleshooting

### Build Fails
- Check build command is `npm run build`
- Check output directory is `dist`
- Ensure `next.config.js` has `output: 'export'`

### Images Not Loading
- Cloudflare Pages serves from CDN
- Ensure images are in `/public` folder
- Or use external image URLs

### Domain Not Working
- DNS propagation takes 24-48 hours
- Check DNS records in Cloudflare dashboard
- Ensure SSL certificate is active

---

## Advanced: Cloudflare Workers (Optional)

For dynamic features later:
- Contact form handling
- Newsletter API
- Search functionality

All free on Workers free tier (100k requests/day)

---

## Ready?

1. Create GitHub repo
2. Push this code
3. Connect to Cloudflare Pages
4. Buy domain (optional)
5. Start writing!

**Questions?** Check DEPLOY.md for general deployment info.
