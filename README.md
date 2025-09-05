# Operations Research Case Study - Fabrics and Fall Fashions

**Student:** Ahmed Abdulla Alshehhi  
**ID:** 201411406  
**Case Study:** Fabrics and Fall Fashions – Case 4.1

## Overview

This is a frontend-only website for an Operations Research case study analysis. The website allows users to upload Excel files, analyze production scenarios, and visualize results through interactive charts.

## Features

- **Excel Integration**: Upload and parse `.xlsx` files using SheetJS
- **Interactive Analysis**: View production plans, profits, and binding resources
- **Scenario Comparison**: Interactive bar chart comparing different scenarios
- **Q&A Section**: Collapsible panels with detailed answers to case study questions
- **Security Features**: Anti-copy protections and watermarking
- **Responsive Design**: Works on desktop and mobile devices

## Files Structure

```
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── style.css           # Custom CSS styles
├── README.md           # This file
└── Excel Files/        # Your case study Excel files
    ├── trendlines_lp.xlsx
    ├── trendlines_lp_preloaded.xlsx
    └── trendlines_lp_with_scenarios.xlsx
```

## Deployment to GitHub Pages

### Method 1: Direct Upload to GitHub

1. Create a new repository on GitHub
2. Upload all files (`index.html`, `script.js`, `style.css`) to the root directory
3. Go to repository Settings → Pages
4. Select "Deploy from a branch" → "main" → "/ (root)"
5. Click Save
6. Your site will be available at `https://yourusername.github.io/repository-name`

### Method 2: Using GitHub Desktop

1. Clone your repository locally
2. Copy the files to the repository folder
3. Commit and push changes
4. Enable GitHub Pages in repository settings

### Method 3: Using Git Command Line

```bash
git init
git add .
git commit -m "Initial commit - Operations Research Case Study"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo-name.git
git push -u origin main
```

## Customization

### Updating Excel Files

1. Replace the Excel files in your repository
2. The website will automatically detect and parse the new files when uploaded

### Modifying Content

- **Questions/Answers**: Edit the HTML in `index.html` in the Q&A section
- **Styling**: Modify `style.css` for custom colors, fonts, or layouts
- **Functionality**: Update `script.js` for additional features

### Adding New Scenarios

In `script.js`, add new scenarios to the `scenarioData` object:

```javascript
const scenarioData = {
    'your-scenario': {
        name: 'Your Scenario Name',
        items: {
            'TW': 12500,
            'CS': 4000,
            // ... other items
        },
        profit: 8000000,
        bindingResources: ['Wool', 'Acetate', 'Silk']
    }
};
```

## Security Features

The website includes several anti-copy protections:

- Disabled right-click context menu
- Disabled text selection
- Disabled copy keyboard shortcuts (Ctrl+A, Ctrl+C, etc.)
- Disabled F12 (Developer Tools)
- Background watermark with student name and ID
- Disabled drag and drop

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Dependencies

All dependencies are loaded via CDN:

- **TailwindCSS**: For styling and responsive design
- **Chart.js**: For interactive charts
- **SheetJS**: For Excel file parsing

## Troubleshooting

### Excel Files Not Loading

1. Ensure files are in `.xlsx` format
2. Check browser console for error messages
3. Verify file structure matches expected format

### Chart Not Displaying

1. Check if Chart.js CDN is loading
2. Verify data format in `scenarioData`
3. Check browser console for JavaScript errors

### Styling Issues

1. Ensure TailwindCSS CDN is loading
2. Check if `style.css` is properly linked
3. Verify responsive breakpoints

## Support

For technical issues or questions about the case study content, please refer to:

- The original case study materials
- Your course instructor
- The GitHub repository issues section

## License

This project is for educational purposes only. All rights reserved.

---

**Note**: This website is designed to work entirely in the browser without any backend requirements, making it perfect for GitHub Pages hosting.
