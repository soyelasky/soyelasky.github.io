# Soyela Sky — Digital Creative Portfolio

✨ A beautiful, modern portfolio website for digital creative services.

## Live Site
**https://soyelasky.github.io**

## Features

✨ **Fully Responsive Design**
- Mobile, tablet, and desktop optimized
- Smooth animations and transitions
- Accessible navigation

🎨 **Service Showcase**
- 8+ digital creative services
- Service cards with hover effects
- Organized pricing tabs

💰 **Transparent Pricing**
- Multiple pricing tiers
- Hour breakdowns for clarity
- Bundle packages with savings
- Add-ons marketplace

📋 **Contact Form**
- Real-time validation
- Email format checking
- Service prefilling
- Success confirmation

🎯 **Analytics Ready**
- Form submission tracking
- CTA click tracking
- Console logging for debugging
- Google Analytics integration points

## Getting Started

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/soyelasky/soyelasky.github.io.git
cd soyelasky.github.io
```

2. Open `index.html` in your browser or use a local server:
```bash
python -m http.server 8000
# or
npx serve
```

3. Edit files directly and refresh to see changes

## Customization

### Update Content
Edit `index.html` to customize:
- Hero text and messaging
- Service descriptions
- Pricing details
- Portfolio items
- Contact information

### Modify Styling
Edit `styles.css` to customize:
- Color scheme (CSS variables at top)
- Typography and fonts
- Spacing and layout
- Animations and transitions

### Enhance Functionality
Edit `script.js` to:
- Connect to email service (Formspree, EmailJS, etc.)
- Add form backend integration
- Implement analytics tracking
- Add portfolio image galleries

## Connect Contact Form

The form currently logs to console. To make it functional:

### Option 1: Formspree
```javascript
// In script.js submitForm() function, replace the success section with:
fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  body: new FormData(document.querySelector('form')),
  headers: {
    'Accept': 'application/json'
  }
}).then(response => {
  if (response.ok) {
    document.getElementById('form-wrap').style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
  }
});
```

### Option 2: EmailJS
```javascript
emailjs.init('YOUR_PUBLIC_KEY');

emailjs.send('SERVICE_ID', 'TEMPLATE_ID', {
  from_name: fname + ' ' + lname,
  from_email: email,
  to_email: 'your-email@example.com',
  message: message,
  service: service
});
```

## File Structure

```
├── index.html        Main HTML file
├── styles.css        Complete styling
├── script.js         JavaScript functionality
├── README.md         This file
└── .gitignore        Git configuration
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Performance Tips

- Images are optimized via Google Fonts CDN
- CSS is minified and critical
- JavaScript is vanilla (no dependencies)
- Static site hosted on GitHub Pages for fast delivery

## SEO

- Semantic HTML structure
- Meta descriptions in place
- Proper heading hierarchy
- Alt text ready for images
- Mobile-first responsive design
- Fast page load times

## Next Steps

1. **Add your photo** — Replace placeholder in hero section
2. **Connect email service** — Implement form backend
3. **Add portfolio items** — Replace project placeholders with real work
4. **Custom domain** — Point your domain to GitHub Pages
5. **Analytics** — Add Google Analytics or similar
6. **Blog/Updates** — Consider adding a news section

## License

Feel free to use this as a template for your own portfolio.

## Support

For issues or questions, check the GitHub Issues page or reach out via the contact form.

---

**Made with ✨ by Soyela Sky**  
Working online, globally.