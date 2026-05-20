# JN Custom Fabrication Website — Setup & Running Guide (Windows 11 Pro)

This is a static HTML/CSS/JavaScript website for JN Custom Fabrication. No build tools or backend required — just open and run!

---

## Quick Start (Easiest — 30 seconds)

### Option 1: VS Code Live Server (Recommended)

1. **Open the project folder in VS Code**
   ```
   File → Open Folder → Navigate to folder 
   ```

2. **Install Live Server extension** (if not already installed)
   - Click Extensions icon (or `Ctrl+Shift+X`)
   - Search `Live Server`
   - Install by Ritwick Dey (should be the first result)

3. **Start Live Server**
   - Right-click `index.html` in the file tree
   - Select **"Open with Live Server"**
   - Browser opens automatically at `http://127.0.0.1:5500`

✅ **Done!** Site is live. Edit any file and it auto-refreshes.

---

## Other Options

### Option 2: Python (Built-in on Windows 11)

1. **Open Command Prompt** and navigate to the project:
   ```cmd
   cd D:\E\JN
   ```

2. **Start Python HTTP server:**
   ```cmd
   python -m http.server 8000
   ```

3. **Open browser:** `http://localhost:8000`

4. **Stop server:** Press `Ctrl+C` in Command Prompt

---

### Option 3: Node.js http-server

1. **Install http-server globally** (one-time):
   ```cmd
   npm install -g http-server
   ```

2. **Navigate and run:**
   ```cmd
   cd D:\E\JN
   http-server
   ```

3. **Open browser:** `http://localhost:8080`

---

### Option 4: Windows IIS (Advanced)

1. **Enable IIS:**
   - Settings → Apps → Programs and Features → Turn Windows features on or off
   - Check "Internet Information Services"
   - Click OK and restart

2. **Add website to IIS Manager:**
   - Open IIS Manager (Windows key + `inetmgr`)
   - Right-click Sites → Add Website
   - Name: `JN Custom Fabrication`
   - Physical path: `D:\E\JN`
   - Port: `80` (or any unused port)

3. **Navigate to:** `http://localhost`

---

## File Structure

```
D:\E\JN\
├── index.html              Home page (start here)
├── about.html              About / Services / Team
├── gallery.html            Project gallery with lightbox
├── contact.html            Contact form & info
│
├── css/
│   ├── colors.css          ← SWAP YOUR PANTONE HEX CODES HERE
│   └── style.css           Layout, typography, components
│
├── js/
│   └── main.js             Navbar, gallery filter, lightbox, form validation
│
├── COLORS.md               Pantone swatch reference guide
├── .gitignore
└── README.md               This file
```

---

## Customization

### 1. Update Pantone Colours

1. Open `css/colors.css`
2. Find the CSS variables (look for `--color-primary`, `--color-accent`, etc.)
3. Replace the hex values with your approved Pantone hex codes
4. **One change cascades across all pages automatically**
5. See `COLORS.md` for the full reference table

### 2. Replace Placeholder Images

- All images currently use `https://placehold.co` placeholders
- Replace URLs in the HTML files with your own image paths
- Recommended sizes:
  - Hero images: 1920×1080px
  - Product/portfolio: 600×450px
  - Team photos: 300×300px (round-cropped to circles)

### 3. Update Business Details

Search for and replace:
- `42 Forest Road, Caringbah, NSW 2229` → your address
- `(02) 9540-1847` → your phone
- `info@jncustomfab.com.au` → your email
- Team names, bios, stats, hours, etc. (all are in placeholders in the HTML)

---

## Features

✅ **Fully Responsive** — Mobile, tablet, desktop  
✅ **Brass-themed Design** — Professional industrial aesthetic  
✅ **Gallery Lightbox** — Click images to expand, keyboard navigation (← → to browse, ESC to close)  
✅ **Contact Form** — Client-side validation, success message  
✅ **Navbar Scroll Effect** — Shrinks & shadows on scroll  
✅ **CSS Custom Properties** — Change all colours in one file  
✅ **No Dependencies** — Bootstrap & icons via CDN, pure JS (no jQuery)

---

## Browser Support

- Chrome / Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Troubleshooting

### Images not loading?
- Check browser console (F12) for 404 errors
- Placehold.co placeholders require internet connection
- Replace with local image paths

### Form not submitting?
- Check browser console for JS errors
- Form is client-side only — no backend email setup
- To enable real submissions, add backend service (e.g., Formspree, EmailJS, or Node.js backend)

### Colours not updating?
- Hard refresh browser: `Ctrl+Shift+R` or `Ctrl+F5`
- Clear browser cache if Live Server not auto-refreshing

### "Cannot GET /" error?
- Make sure you're serving from the **d:\E\JN** directory, not a subfolder
- Verify `index.html` exists in that folder

---

## Next Steps

1. ✅ Get your Pantone hex codes → swap into `css/colors.css`
2. ✅ Replace placeholder images with your own photos
3. ✅ Update contact details and business info in HTML files
4. ✅ Test on desktop, tablet, mobile (browser DevTools: F12 → toggle device toolbar)
5. ✅ Deploy to web host (GitHub Pages, Netlify, Vercel, or traditional hosting)

---

## Deploy to the Web

### Free Options:

**GitHub Pages** (recommended for this static site):
```cmd
cd D:\E\JN
git branch -M main
git push -u origin main
```
Then enable GitHub Pages in repo Settings → Pages → Source: Main branch

**Netlify:**
- Drag-and-drop the `D:\E\JN` folder to [netlify.com](https://netlify.com)
- Auto-deploys on every git push if connected

**Vercel:**
- Connect your GitHub repo at [vercel.com](https://vercel.com)
- Auto-deploys on push

---

## Questions?

Refer to inline comments in the code:
- `css/style.css` — CSS variable usage, responsive breakpoints
- `js/main.js` — How gallery filter, lightbox, and form validation work
- `COLORS.md` — Full colour variable reference with Pantone swatch table

---

*Last updated: May 2026*
