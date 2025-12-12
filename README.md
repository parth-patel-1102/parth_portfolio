# Premium Portfolio Website

A modern, minimal, and highly polished personal portfolio website built with Next.js and Tailwind CSS. Features a premium design aesthetic with smooth animations, dark mode support, and full responsiveness.

## ✨ Features

- **Modern Design**: Clean, minimal aesthetic with premium feel
- **Fully Responsive**: Mobile-first design that works on all devices
- **Dark Mode**: Toggle between light and dark themes with localStorage persistence
- **Smooth Animations**: Tasteful micro-interactions and scroll animations
- **Accessibility**: Semantic HTML, keyboard navigation, ARIA labels, proper focus states
- **Performance Optimized**: Fast loading with optimized images and minimal JavaScript
- **SEO Ready**: Proper meta tags and semantic structure

## 🎨 Design System

### Colors
- **Primary Navy**: `#0B1020` - Deep navy background
- **Gold Accent**: `#D4AF37` - Premium gold for highlights and CTAs
- **Neutral Grays**: Soft grays for text and subtle elements

### Typography
- **Font**: Inter - Modern, clean, and highly readable
- **Hierarchy**: Clear typographic scale for excellent readability

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd premium-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/
│   ├── components/          # React components
│   │   ├── Navbar.tsx      # Navigation with mobile menu
│   │   ├── Hero.tsx        # Hero section with animated text
│   │   ├── About.tsx       # About section with stats
│   │   ├── Portfolio.tsx   # Design portfolio grid
│   │   ├── Projects.tsx    # Software projects showcase
│   │   ├── Experience.tsx  # Timeline and skills
│   │   ├── Testimonials.tsx # Client testimonials carousel
│   │   ├── Contact.tsx     # Contact form and info
│   │   ├── Footer.tsx      # Footer with links
│   │   └── ThemeProvider.tsx # Dark mode context
│   ├── globals.css         # Global styles and utilities
│   ├── layout.tsx          # Root layout
│   └── page.tsx           # Main page component
├── public/                 # Static assets
├── tailwind.config.js     # Tailwind configuration
└── package.json           # Dependencies and scripts
```

## 🛠️ Customization

### Personal Information
Update the following files with your information:

1. **Hero Section** (`app/components/Hero.tsx`):
   - Change "Your Name" to your actual name
   - Update the animated headlines
   - Modify the description

2. **About Section** (`app/components/About.tsx`):
   - Update the bio paragraphs
   - Modify the stats (problems solved, requests handled, etc.)
   - Update the tools/technologies list

3. **Projects Section** (`app/components/Projects.tsx`):
   - Replace with your actual projects
   - Update GitHub and demo links
   - Modify tech stacks and achievements

4. **Experience Section** (`app/components/Experience.tsx`):
   - Update work experience details
   - Modify skills and certifications
   - Add your actual credential links

5. **Contact Section** (`app/components/Contact.tsx`):
   - Update contact information
   - Replace email addresses
   - Update social media links

### Styling
- Colors can be modified in `tailwind.config.js`
- Global styles are in `app/globals.css`
- Component-specific styles use Tailwind classes

### Images
- Replace placeholder images in the Portfolio section
- Add your actual project screenshots
- Optimize images for web (WebP format recommended)

## 📧 Contact Form Setup

The contact form currently uses a `mailto:` fallback. For production, consider integrating:

- **Formspree**: Simple form handling service
- **Netlify Forms**: If deploying to Netlify
- **Custom API**: Build your own form handler

### Formspree Integration Example:
```jsx
// In Contact.tsx, update the form action
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify
3. Configure form handling if using Netlify Forms

### Other Platforms
The site can be deployed to any static hosting service that supports Next.js.

## 🎯 Performance Tips

- **Images**: Use Next.js Image component for automatic optimization
- **Fonts**: Fonts are loaded via Google Fonts with `display=swap`
- **Code Splitting**: Next.js automatically splits code for optimal loading
- **Animations**: Use CSS transforms for smooth 60fps animations

## ♿ Accessibility Features

- Semantic HTML structure
- Proper heading hierarchy
- Keyboard navigation support
- Focus indicators
- ARIA labels where needed
- Color contrast compliance
- Screen reader friendly

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using Next.js, Tailwind CSS, and modern web technologies.**