# GitHub Pages Deployment Guide

## 📋 Prerequisites

- GitHub account
- Repository set up with the qr-generator files
- Git installed on your local machine

## 🚀 Step-by-Step Deployment

### 1. Prepare Your Repository

```bash
# Make sure all files are added
git add .

# Commit your changes
git commit -m "Initial commit: QR code generator with Apple Design System"

# Push to main branch (default)
git push origin main
```

### 2. Configure GitHub Pages

1. **Navigate to your repository settings**
   - Go to: `https://github.com/YOUR_USERNAME/qr-generator/settings`

2. **Find "Pages" in the sidebar**
   - Left sidebar → Pages

3. **Configure source**
   - Source: Deploy from a branch
   - Branch: `main`
   - Folder: `/ (root)`

4. **Save settings**
   - Click Save

### 3. Wait for Deployment

- GitHub will automatically build and deploy your site
- Initial deployment takes 1-2 minutes
- Subsequent deployments take 10-30 seconds

### 4. Access Your Site

Your QR generator will be available at:
```
https://YOUR_USERNAME.github.io/qr-generator/
```

Example:
```
https://devonepao.github.io/qr-generator/
```

## 🔄 Continuous Updates

### Making Changes

1. Make changes locally
2. Stage changes:
   ```bash
   git add .
   ```
3. Commit:
   ```bash
   git commit -m "Your descriptive commit message"
   ```
4. Push:
   ```bash
   git push origin main
   ```

GitHub Pages will automatically redeploy within seconds.

## 🎯 Custom Domain (Optional)

If you want to use a custom domain:

1. **Update _config.yml**
   ```yaml
   url: https://yourdomain.com
   baseurl: /
   ```

2. **Create CNAME file**
   ```bash
   echo "yourdomain.com" > CNAME
   git add CNAME
   git commit -m "Add custom domain"
   git push origin main
   ```

3. **Configure DNS**
   - Update your domain's DNS records to point to GitHub Pages
   - See GitHub's documentation for your DNS provider

## 🐛 Troubleshooting

### Site not loading
- **Solution**: Wait 1-2 minutes for initial deployment
- Check Settings → Pages for any error messages
- Verify branch is set to `main` and folder is `/ (root)`

### Assets not loading (CSS, JS)
- **Solution**: The `.nojekyll` file is present (it is)
- Verify all files are pushed: `git push origin main`
- Check file paths in HTML are relative or absolute from root

### GitHub Pages build failure
- Check the Actions tab for error logs
- Ensure HTML, CSS, JS files have no syntax errors
- Try removing `_config.yml` if it causes issues

### Service Worker issues
- Service Worker only works over HTTPS (GitHub Pages is HTTPS by default)
- Check browser console for SW registration errors
- Clear browser cache and hard refresh (Cmd+Shift+R on Mac)

## 📊 Monitoring Deployment

### Check Build Status

1. Go to: `https://github.com/YOUR_USERNAME/qr-generator`
2. Click on the Actions tab
3. See deployment logs and status

### View Live Site

1. Settings → Pages
2. Click the "Visit site" button
3. Or navigate directly to your URL

## 🔐 Security & Privacy

### GitHub Pages Features
- ✅ HTTPS enabled by default
- ✅ SSL certificate provided automatically
- ✅ Works with custom domains

### Application Privacy
- ✅ All QR generation happens client-side
- ✅ No data sent to external servers
- ✅ No tracking or analytics

## 📝 Tips & Best Practices

1. **Keep the main branch clean**
   - Use branches for development
   - Merge only tested code to main

2. **Write descriptive commit messages**
   - Helps track changes history
   - Makes troubleshooting easier

3. **Test locally first**
   ```bash
   python3 -m http.server 8000
   # Then visit http://localhost:8000
   ```

4. **Monitor the Actions tab**
   - See deployment status
   - Check for any errors
   - Review build logs

5. **Use .gitignore**
   - Included in repo
   - Prevents unnecessary files from being pushed

## 🎉 You're Done!

Your QR Code Generator is now live on GitHub Pages!

Share your URL:
```
https://YOUR_USERNAME.github.io/qr-generator/
```

## 📞 Need Help?

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Troubleshooting GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages)
- GitHub Community Forums

## 🚀 Next Steps

Consider:
- Adding analytics (optional, respects privacy)
- Creating a custom domain
- Adding more features
- Improving SEO with meta tags
- Creating social media previews

---

**Happy sharing! Your QR generator is ready for the world.** 🌍
