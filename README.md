# Rahul Kumar - Portfolio Website

A clean, professional developer portfolio built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **Home**: Hero section with tech stack and featured projects
- **About**: Professional bio and areas of expertise
- **Projects**: Grid of projects with detail pages
- **Blog**: Blog listing with individual post pages
- **Resume**: Professional resume with PDF download
- **Contact**: Contact form and social links

## 🛠 Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Routing**: React Router DOM
- **Icons**: Lucide React

## 📦 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Install dependencies
npm install
# or
bun install

# Start development server
npm run dev
# or
bun dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
bun run build
```

The output will be in the `dist` folder.

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/           # shadcn/ui components
│   ├── Header.tsx    # Navigation header
│   ├── Footer.tsx    # Site footer
│   ├── Layout.tsx    # Page layout wrapper
│   ├── ProjectCard.tsx
│   ├── BlogCard.tsx
│   └── TechBadge.tsx
├── data/             # Static data
│   ├── projects.ts   # Project information
│   └── blog.ts       # Blog posts
├── pages/            # Page components
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── ProjectDetail.tsx
│   ├── Blog.tsx
│   ├── BlogPost.tsx
│   ├── Resume.tsx
│   └── Contact.tsx
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
└── App.tsx           # Main app with routing
```

## 🎨 Customization

### Colors & Theme

Edit `src/index.css` to customize the color palette. All colors use CSS custom properties with HSL values.

### Content

- **Projects**: Edit `src/data/projects.ts`
- **Blog Posts**: Edit `src/data/blog.ts`
- **Personal Info**: Update content in page components

### Resume

Replace `public/Rahul_Kumar_Resume.pdf` with your resume file.

## 🚀 Deployment

### Vercel

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm run build
# Deploy the dist folder
```

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 👤 Author

**Rahul Kumar**
- GitHub: [@sabrahul](https://github.com/sabrahul)
- LinkedIn: [Rahul Kumar](https://www.linkedin.com/in/rahul-kumar-553b3023b)
- Email: sabrk99@gmail.com
