# Network Attack Detection System - Website

## 🌐 Professional Presentation Website

A modern, responsive, and interactive website showcasing the Machine Learning Network Attack Detection System project.

## ✨ Features

- **Modern Design**: Beautiful gradient effects, smooth animations, and glassmorphism
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Elements**: 
  - Click-to-enlarge visualizations with modal view
  - Animated statistics counters
  - Smooth scrolling navigation
  - Tab-based results display
  - Progress bar animations
- **Complete Content**: All project sections, models, results, and visualizations
- **Professional Layout**: Clean sections for Problem, Dataset, Models, Results, Visualizations, and Conclusion
- **Fast Loading**: Optimized images with lazy loading
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🚀 Quick Start

### Method 1: Direct Open (Simplest)
**Windows:**
```bash
# Double-click on:
open_website.bat

# Or simply double-click:
index.html
```

**Mac/Linux:**
```bash
open index.html
# or
xdg-open index.html  # Linux
```

### Method 2: Local Web Server (Recommended)
```bash
# Navigate to website folder
cd website

# Python 3
python -m http.server 8000

# Then open browser to:
# http://localhost:8000
```

**Why use a web server?**
- Proper MIME types for resources
- Better performance testing
- Avoids CORS issues if you add API calls later

### Method 3: Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📁 File Structure

```
website/
├── index.html                              # Main HTML file
├── style.css                               # All styles and animations
├── script.js                               # Interactive JavaScript
├── open_website.bat                        # Quick launcher (Windows)
├── README.md                               # This file
├── visualizations/                         # All project visualizations (8 PNGs)
│   ├── class_distribution.png
│   ├── confusion_matrices.png
│   ├── correlation_matrix.png
│   ├── feature_distributions.png
│   ├── feature_importance.png
│   ├── model_comparison.png
│   ├── multiclass_confusion_matrix.png
│   └── roc_curves.png
├── Network_Attack_Detection_Report_v3.pdf  # Full project report
└── Network_Attack_Detection.ipynb          # Jupyter notebook
```

## 🎨 Design Highlights

### Color Scheme
- **Primary**: Purple/Blue gradient (#667eea to #764ba2)
- **Accent**: Pink gradient (#f093fb to #f5576c)
- **Success**: Green (#10b981)
- **Dark**: Professional dark blue (#1a202c)

### Typography
- **Font Family**: Inter (modern sans-serif)
- **Code Font**: JetBrains Mono (for code snippets)
- **Weights**: 300, 400, 600, 700, 800

### Animations
- Smooth fade-in on scroll
- Counter animations for statistics
- Progress bar fills
- Hover effects on cards
- Modal transitions
- Gradient animations

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (full layout)
- **Tablet**: 768px - 1199px (adjusted grid)
- **Mobile**: < 768px (single column, hamburger menu)

## 🔧 Customization

### Change Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary: #667eea;
    --secondary: #764ba2;
    --accent: #f093fb;
    /* ... more variables */
}
```

### Add/Remove Sections
1. Edit `index.html` to add/remove sections
2. Update navigation menu accordingly
3. Ensure section IDs match navigation links

### Update Content
- **Results**: Edit the performance tables in the Results section
- **Visualizations**: Replace images in `visualizations/` folder
- **Text**: Update descriptions directly in HTML

## 🌐 Deployment Options

### Option 1: GitHub Pages (FREE)
1. Create a GitHub repository
2. Push the `website` folder contents
3. Go to Settings → Pages
4. Select branch and `/root` or `/website` folder
5. Your site will be at: `https://yourusername.github.io/repo-name/`

### Option 2: Netlify (FREE)
1. Sign up at [netlify.com](https://www.netlify.com)
2. Drag and drop the `website` folder
3. Get instant HTTPS URL
4. Optional: Connect to GitHub for auto-deploy

### Option 3: Vercel (FREE)
1. Sign up at [vercel.com](https://vercel.com)
2. Import GitHub repository
3. Select website folder
4. Deploy with one click

### Option 4: Traditional Web Hosting
Upload all files via FTP to your web host's public_html folder.

## 🔍 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance

- **Load Time**: < 2 seconds on fast connections
- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices, SEO)
- **Image Optimization**: All images compressed to < 500KB
- **Lazy Loading**: Images load as you scroll

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern features (Grid, Flexbox, Custom Properties)
- **JavaScript (ES6+)**: Vanilla JS, no dependencies
- **Font Awesome 6.4**: Icons
- **Google Fonts**: Inter & JetBrains Mono

## 📊 Sections Overview

1. **Hero**: Eye-catching introduction with key stats
2. **Problem Understanding**: Project objectives and ML approach
3. **Dataset**: NSL-KDD dataset information and attack types
4. **Models**: Baseline and advanced ML models
5. **Results**: Interactive tabs for binary/multi-class results
6. **Visualizations**: Gallery with modal view
7. **Conclusion**: Key findings and future work

## 🎯 Interactive Features

- **Smooth Scrolling**: Click navigation links for smooth scrolling
- **Mobile Menu**: Hamburger menu for mobile devices
- **Image Modals**: Click visualizations to view full-size
- **Tabs**: Switch between binary and multi-class results
- **Scroll to Top**: Button appears after scrolling down
- **Active Links**: Current section highlighted in navigation
- **Animated Counters**: Stats animate when scrolled into view
- **Progress Bars**: Fill animations for performance metrics

## 💡 Tips

1. **Best Experience**: View on desktop at 1920×1080 or higher
2. **Mobile**: Website fully functional on phones and tablets
3. **Printing**: Use browser's print function for PDF export
4. **Sharing**: Share the deployed URL with professors/colleagues
5. **Presentation**: Use full-screen mode (F11) for presentations

## 🐛 Troubleshooting

**Images not loading?**
- Ensure `visualizations/` folder is in same directory as `index.html`
- Check image file names match exactly (case-sensitive on some systems)

**Visualizations folder missing?**
- Run the main Python script to generate visualizations
- Or manually copy from parent `visualizations/` folder

**Links to PDF/Notebook not working?**
- Ensure files are in the `website/` folder
- Check file names match exactly

**Animations not working?**
- Ensure JavaScript is enabled in browser
- Check browser console for errors (F12)

## 📧 Support

For questions or issues:
- Check the main project README.md
- Review the Python script documentation
- Consult with course instructor

## 📄 License

Educational project for Machine Learning course.

---

**Created with ❤️ for ML Course | December 2025**

Instructor: Professor Dr. Abdul Razaque, PhD & Postdoc
