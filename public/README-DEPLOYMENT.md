# AUTONEX Landing Page - Deployment Guide

## Overview
This landing page is built for GitHub Pages deployment. All content is editable via JSON configuration for easy non-technical updates.

## File Structure
```
public/
  ├── favicon.png              # Logo used as favicon
  ├── content.json             # All editable content (text, links, etc.)
  └── README-DEPLOYMENT.md     # This file

src/
  ├── assets/
  │   ├── autonex-logo.png     # Main logo
  │   ├── hero-banner.png      # Hero section background
  │   ├── project-line-follower.png
  │   ├── project-robotic-arm.png
  │   └── project-iot-dashboard.png
  └── components/              # React components (Header, Hero, etc.)
```

## How to Edit Content

### 1. Text Content
Edit `public/content.json` to update:
- Site title and tagline
- Hero section text
- Feature descriptions
- Project titles and descriptions
- Event details
- Contact information
- Social media links

### 2. Images
Replace images in `src/assets/` with new files of the same name:
- Keep image dimensions similar to originals
- Use PNG or WebP format
- Optimize images before upload (< 300KB for hero, < 100KB for projects)

### 3. Colors & Styling
If you need to adjust colors, edit `src/index.css`:
```css
--primary: 175 100% 41%;        /* Teal accent color */
--secondary: 172 85% 66%;       /* Soft cyan */
--background: 222 80% 8%;       /* Dark navy background */
--card: 207 53% 7%;             /* Card background */
```

## GitHub Pages Deployment

### Initial Setup
1. Push code to your GitHub repository
2. Go to repository Settings → Pages
3. Set Source to "Deploy from a branch"
4. Select branch: `main` and folder: `/ (root)`
5. Click Save

### Updating Content
1. Edit `public/content.json` directly on GitHub
2. Commit changes
3. GitHub Actions will automatically rebuild and deploy
4. Changes will be live in 2-5 minutes

### Custom Domain (Optional)
1. Go to repository Settings → Pages
2. Add your custom domain in the "Custom domain" field
3. Update your DNS records as instructed
4. Enable "Enforce HTTPS"

## SEO & Metadata
The site includes optimized SEO:
- Title tags with keywords
- Meta descriptions
- OpenGraph tags for social sharing
- Semantic HTML structure
- Accessible color contrast
- Mobile-responsive design

## Color Variables Reference
```
Primary Teal:    #00d1bf
Soft Cyan:       #60f2df
Dark Navy:       #071022
Card Surface:    #08121a
Muted Text:      #9fb6bd
```

## Support
For technical issues or questions:
- Email: contact@autonex.club
- Check React/Vite documentation for build issues
- Verify all JSON syntax is valid before committing

## Design Notes
- NO glass/frosted effects used (per requirements)
- Clean geometric aesthetic
- High contrast for accessibility
- Inter font family for modern tech look
- Subtle animations on scroll and hover
