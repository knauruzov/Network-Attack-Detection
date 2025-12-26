# Website Deployment Guide

Complete guide to deploying your Network Attack Detection System website online.

## 🚀 Quick Deployment Options

### Option 1: GitHub Pages (Recommended - FREE)

**Advantages:**
- ✅ Completely free
- ✅ HTTPS by default
- ✅ Easy to update
- ✅ Version control included
- ✅ Custom domain support

**Steps:**

1. **Create GitHub Repository**
   ```bash
   # If not already a Git repo
   git init
   git add .
   git commit -m "Initial commit - ML Network IDS Website"
   ```

2. **Push to GitHub**
   ```bash
   # Create new repo on GitHub, then:
   git remote add origin https://github.com/yourusername/network-ids-ml.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: Deploy from branch
   - Branch: `main`
   - Folder: `/website` (or `/root` if website files are at root)
   - Click Save

4. **Access Your Site**
   - URL: `https://yourusername.github.io/network-ids-ml/`
   - Wait 1-2 minutes for first deployment

**Custom Domain (Optional):**
- Buy domain from Namecheap, GoDaddy, etc.
- Add CNAME file to repository with your domain
- Configure DNS in domain registrar
- Enable in GitHub Pages settings

---

### Option 2: Netlify (Easiest - FREE)

**Advantages:**
- ✅ Drag-and-drop deployment
- ✅ Instant HTTPS
- ✅ Automatic deployments from Git
- ✅ Preview deployments
- ✅ Form handling (if you add contact forms)

**Method A: Drag & Drop**

1. Visit [netlify.com](https://www.netlify.com)
2. Sign up (free account)
3. Drag your `website` folder to the upload area
4. Done! Get instant URL like `your-site-name.netlify.app`

**Method B: Git Integration (Better)**

1. Push code to GitHub (see GitHub Pages steps 1-2)
2. Sign in to Netlify
3. Click "New site from Git"
4. Connect to GitHub
5. Select your repository
6. Build settings:
   - Base directory: `website` (if not at root)
   - Build command: (leave empty for static site)
   - Publish directory: `.` or `website`
7. Click "Deploy site"

**Custom Domain:**
- In Netlify: Domain settings → Add custom domain
- Follow DNS configuration instructions
- Free HTTPS automatically configured

---

### Option 3: Vercel (Best for Developers - FREE)

**Advantages:**
- ✅ Excellent performance
- ✅ Global CDN
- ✅ Git integration
- ✅ Preview deployments
- ✅ Analytics included

**Steps:**

1. Visit [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your repository
5. Configure:
   - Framework Preset: Other
   - Root Directory: `website` (if applicable)
6. Click "Deploy"
7. Get URL: `your-project.vercel.app`

**Custom Domain:**
- Project Settings → Domains
- Add your domain
- Configure DNS as instructed

---

### Option 4: Firebase Hosting (Google - FREE)

**Advantages:**
- ✅ Google infrastructure
- ✅ Very fast
- ✅ Free SSL
- ✅ CLI deployment

**Steps:**

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login & Initialize**
   ```bash
   firebase login
   firebase init hosting
   ```

3. **Configuration**
   - Select/create project
   - Public directory: `website`
   - Single-page app: No
   - Overwrite index.html: No

4. **Deploy**
   ```bash
   firebase deploy
   ```

5. **Access**
   - URL: `your-project.web.app`

---

### Option 5: Cloudflare Pages (FREE)

**Advantages:**
- ✅ Fastest global CDN
- ✅ Unlimited bandwidth
- ✅ Git integration
- ✅ Free custom domain

**Steps:**

1. Visit [pages.cloudflare.com](https://pages.cloudflare.com)
2. Sign up
3. Connect GitHub account
4. Select repository
5. Build settings:
   - Build command: (empty)
   - Build output directory: `website`
6. Deploy
7. Get URL: `your-project.pages.dev`

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All images load correctly locally
- [ ] All links work (navigation, PDF, notebook)
- [ ] Responsive design tested (mobile, tablet, desktop)
- [ ] Browser testing (Chrome, Firefox, Safari)
- [ ] Spelling and grammar checked
- [ ] Contact information updated (if any)
- [ ] Analytics code added (optional)
- [ ] Meta tags for SEO set correctly
- [ ] Social media preview images configured
- [ ] Performance optimized (compress images)

## 🔧 Post-Deployment

### 1. Test Your Live Site

- Open in incognito/private window
- Test all navigation links
- Check all visualizations load
- Verify PDF and notebook download
- Test on mobile device
- Check loading speed

### 2. Add to README

Update main project README with live URL:
```markdown
## 🌐 Live Demo
View the project website: [https://your-site-url.com](https://your-site-url.com)
```

### 3. Share

- Email link to professor
- Share with classmates
- Add to LinkedIn projects
- Include in portfolio

### 4. Monitor Performance

**Google PageSpeed Insights:**
- Visit [pagespeed.web.dev](https://pagespeed.web.dev)
- Enter your URL
- Check performance scores
- Follow optimization suggestions

**GTmetrix:**
- Visit [gtmetrix.com](https://gtmetrix.com)
- Analyze your site
- Review recommendations

## 🎨 Custom Domain Setup (Optional)

### 1. Purchase Domain
- Namecheap: ~$10/year
- Google Domains: ~$12/year
- GoDaddy: ~$15/year

### 2. Configure DNS

For GitHub Pages:
```
Type: A
Name: @
Value: 185.199.108.153
       185.199.109.153
       185.199.110.153
       185.199.111.153

Type: CNAME
Name: www
Value: yourusername.github.io
```

For Netlify/Vercel:
- Follow their specific DNS instructions
- Usually just one CNAME record

### 3. Enable HTTPS
- Most platforms auto-configure SSL
- Wait 24-48 hours for DNS propagation
- Force HTTPS in hosting settings

## 📊 Analytics Setup (Optional)

### Google Analytics

1. Create account at [analytics.google.com](https://analytics.google.com)
2. Get tracking ID
3. Add before closing `</head>` tag:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🔒 Security Best Practices

- ✅ Always use HTTPS (automatic on all platforms)
- ✅ Don't commit sensitive data
- ✅ Keep dependencies updated
- ✅ Add `.gitignore` for unnecessary files
- ✅ Use environment variables for API keys (if any)

## 📱 Social Media Preview

Add to `<head>` section for better sharing:

```html
<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://your-site-url.com/">
<meta property="og:title" content="ML Network Attack Detection System">
<meta property="og:description" content="Machine Learning based intrusion detection achieving 99% accuracy">
<meta property="og:image" content="https://your-site-url.com/preview.png">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="https://your-site-url.com/">
<meta property="twitter:title" content="ML Network Attack Detection System">
<meta property="twitter:description" content="Machine Learning based intrusion detection achieving 99% accuracy">
<meta property="twitter:image" content="https://your-site-url.com/preview.png">
```

Create a preview image (1200x630px) showing your project.

## 🚀 Performance Optimization

### Image Optimization

If images are large:
```bash
# Install ImageMagick
# Then resize/compress:
magick convert input.png -resize 1920x -quality 85 output.png
```

Or use online tools:
- [TinyPNG](https://tinypng.com)
- [Squoosh](https://squoosh.app)

### Code Minification

For production, minify CSS/JS:
```bash
# Install minifiers
npm install -g csso-cli uglify-js

# Minify CSS
csso style.css -o style.min.css

# Minify JS
uglifyjs script.js -o script.min.js -c -m
```

Update HTML to use minified versions.

## 🆘 Troubleshooting

**Site not loading after deployment?**
- Check deploy logs for errors
- Ensure file paths are relative (not absolute)
- Verify index.html is in correct directory
- Wait a few minutes for DNS/deployment

**Images broken on live site?**
- Check image paths (use relative paths)
- Ensure images are in repository
- Verify file names match exactly (case-sensitive)

**Slow loading?**
- Compress images
- Enable CDN
- Use lazy loading
- Minify CSS/JS

**Links not working?**
- Use relative URLs
- Check for typos in href attributes
- Test in incognito mode

## 📞 Support

**Platform Documentation:**
- [GitHub Pages Docs](https://docs.github.com/pages)
- [Netlify Docs](https://docs.netlify.com)
- [Vercel Docs](https://vercel.com/docs)
- [Firebase Docs](https://firebase.google.com/docs/hosting)

**Community:**
- Stack Overflow
- Platform-specific forums
- GitHub Issues

---

## 🎓 For Your Course Submission

When submitting to professor:

1. **Live URL**: Provide working link
2. **Repository**: Share GitHub repo (if applicable)
3. **Documentation**: Include this guide
4. **Screenshots**: Take screenshots of live site
5. **Report**: Mention deployment in project report

**Example submission text:**
```
Project Website: https://your-site.netlify.app
GitHub Repository: https://github.com/yourusername/network-ids-ml
Deployment Platform: Netlify
Status: Live and fully functional

The website includes all visualizations, results, and project documentation.
Fully responsive and optimized for all devices.
```

---

**Good luck with your deployment! 🚀**

Remember: Once deployed, you have a professional portfolio piece to show future employers!
