# Deployment Guide

This guide helps you deploy your portfolio website to different platforms.

## 📤 Deploying to GitHub Pages (Free & Easy)

### Step 1: Push to GitHub
```bash
git remote add origin https://github.com/mohammadmehfooz9755/My-Portfolio-Website.git
git branch -M main
git push -u origin main
```

### Step 2: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Build and deployment", select:
   - Source: **Deploy from a branch**
   - Branch: **main** / **root**
4. Click **Save**
5. Your site will be live at: `https://mohammadmehfooz9755.github.io/My-Portfolio-Website/`

---

## 🚀 Deploying to Netlify (Recommended - Easier)

### Option 1: Drag & Drop
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Drag and drop your project folder
4. Your site is live instantly!

### Option 2: Connect GitHub Repository
1. Go to [netlify.com](https://netlify.com)
2. Click **New site from Git**
3. Select GitHub and authorize
4. Choose your repository
5. Select branch: **main**
6. Click **Deploy site**
7. Your site will be live at a Netlify URL

---

## 🌐 Deploying to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **New Project**
3. Import your GitHub repository
4. Click **Deploy**
5. Your site is live at a Vercel URL

---

## 📋 Custom Domain Setup

After deploying, you can connect a custom domain:

### For GitHub Pages:
1. Go to Settings → Pages
2. Add your custom domain under "Custom domain"
3. Update your DNS records (details vary by provider)

### For Netlify:
1. Go to Domain settings
2. Click **Add domain**
3. Follow the DNS setup instructions

---

## 🔍 SEO Optimization Tips

1. **Update Meta Tags**: Edit `index.html` to add:
   - Better description
   - Open Graph tags for social sharing
   - Structured data (Schema.org)

2. **Add Sitemap**: Create `sitemap.xml` with your URLs

3. **Robots.txt**: Create `robots.txt` file:
```
User-agent: *
Allow: /
Sitemap: https://yoursite.com/sitemap.xml
```

4. **Performance**: 
   - Compress images
   - Minify CSS and JavaScript
   - Use lazy loading for images

---

## 📊 Tracking & Analytics

### Add Google Analytics:
1. Create account at [google.com/analytics](https://google.com/analytics)
2. Get your Tracking ID
3. Add to `index.html` before closing `</head>` tag:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-ID');
</script>
```

---

## 🐛 Troubleshooting

### Site not showing?
- Clear browser cache (Ctrl+Shift+Del)
- Check if branch is correctly selected
- Wait 1-2 minutes for deployment

### Images not loading?
- Check image paths in HTML
- Ensure images are in the same directory
- Use relative paths like `./image.jpg`

### Slow performance?
- Compress images before uploading
- Minify CSS and JavaScript
- Enable caching in Netlify settings

---

## 📝 Next Steps

1. **Add Contact Form**: Integrate Formspree or Netlify Forms
2. **Add Blog**: Use static site generator like Jekyll
3. **Add Projects**: Update with live project links
4. **Monitor Analytics**: Track visitor behavior
5. **Keep Updated**: Add new projects and skills regularly

---

## 🎯 Quick Reference

| Platform | Setup Time | Cost | Pros | Cons |
|----------|-----------|------|------|------|
| GitHub Pages | 5 min | Free | Simple, integrated with Git | Limited customization |
| Netlify | 2 min | Free tier available | Easy, great performance, free SSL | May need paid plan for advanced features |
| Vercel | 2 min | Free tier available | Fast, optimized for web | Learning curve |
| Custom Server | 30+ min | Varies | Full control | Requires server knowledge |

---

**Recommended**: Use **Netlify** for the best balance of ease, performance, and features.

Good luck with your portfolio! 🚀
