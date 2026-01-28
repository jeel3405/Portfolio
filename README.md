# Jeel Patel Portfolio

A modern, responsive portfolio website built with React, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Modern glassmorphism design
- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive design
- 🌙 Dark theme
- ⚡ Fast performance with Vite
- 🎯 Sections: Home, About, Projects, Experience, Resume, Contact

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project folder:
   ```bash
   cd Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
Portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Resume.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ParticlesBackground.jsx
│   ├── hooks/
│   │   └── useInView.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Technologies Used

- **React 18** - UI Library
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Customization

### Personal Information

Edit the components to update:
- Name and title in `Hero.jsx`
- Skills in `About.jsx`
- Projects in `Projects.jsx`
- Experience in `Experience.jsx`
- Resume details in `Resume.jsx`
- Contact info in `Contact.jsx`

### Colors

Modify the color palette in `tailwind.config.js`

### Styling

Global styles are in `src/index.css`

## License

MIT License - Feel free to use this template for your own portfolio!
