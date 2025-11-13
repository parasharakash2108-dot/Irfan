# Irfan - AI Services Platform Landing Page

A professional, modern landing page for AI services including AI Agents, Influencer Marketing, Talk Time, and Case Studies.

## 🚀 Features

- **Modern Design**: Clean, professional design with white background
- **Smooth Animations**: Professional animations using Framer Motion
- **Responsive**: Fully responsive design that works on all devices
- **4 Service Categories**:
  - 🤖 AI Agents (3 packages)
  - 👥 Influencer Marketing (4 packages)
  - 📞 Talk Time (3 packages)
  - 💼 Case Studies & Use Cases (4 packages)
- **TypeScript**: Fully typed for better developer experience
- **Tailwind CSS**: Utility-first styling for rapid development
- **SEO Optimized**: Proper meta tags and semantic HTML

## 📦 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Irfan
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Pricing Packages

### 1. AI Agents
- **Startup**: 2 Agents - $300 setup + $99/month
- **Business**: 5 Agents (2 Advanced, 3 General) - $500 setup + $199/month
- **Enterprise**: 5+ Agents + Customization - $1000+ setup + Custom pricing

### 2. Influencer Marketing
- **Startup Promotor**: 3 Videos/month - $299/month
- **Business Promotor**: 5 Videos/month - $499/month
- **Enterprise Promotor**: 10 Videos/month - $899/month
- **Customize Promotor**: Unlimited + Multi-language - Custom pricing

All influencer packages include:
- Image Gallery (Model)
- Audio Gallery
- Script Generation
- B-roll Footage
- Lip-sync Technology
- Video Editing (2D & 3D Motions)

### 3. Talk Time
- **Startup**: $99/month - 500 minutes
- **Business**: $199/month - 1500 minutes
- **Enterprise**: $499/month - 5000 minutes

### 4. Case Studies & Use Cases
- **Demo Package**: $399/month - Interactive demos
- **PPT Presentation**: $499/month - Custom presentations
- **Video Presentation**: $699/month - Professional videos
- **Complete Suite**: Custom pricing - All-in-one solution

## 🎯 Project Structure

```
Irfan/
├── src/
│   ├── components/
│   │   ├── Hero.tsx          # Hero section with animations
│   │   ├── Pricing.tsx       # Pricing section with 4 categories
│   │   ├── Features.tsx      # Features section
│   │   ├── CTA.tsx          # Call-to-action section
│   │   └── Footer.tsx       # Footer component
│   ├── App.tsx              # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── public/                  # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.js     # Tailwind config
└── vite.config.ts         # Vite config
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  primary: { /* your primary colors */ },
  accent: { /* your accent colors */ }
}
```

### Content
- **Hero Section**: Edit `/src/components/Hero.tsx`
- **Pricing**: Edit `/src/components/Pricing.tsx`
- **Features**: Edit `/src/components/Features.tsx`

## 🚀 Deployment

### Build for production
```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 📱 Responsive Design

The landing page is fully responsive and optimized for:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1280px+)

## ✨ Key Features

- **Professional Animations**: Smooth, non-intrusive animations using Framer Motion
- **Better Icons**: Clear, descriptive icons from Lucide React
- **White Background**: Clean white background throughout
- **Perfect Spacing**: Carefully crafted padding and spacing
- **Conversion-Optimized**: Layout follows best practices for high-converting landing pages

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please contact us through the website.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS