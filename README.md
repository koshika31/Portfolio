# Koshika Singh | Developer Portfolio
## 🚀 Advanced Frontend Engineering Course Project

This project is a premium, high-performance, and fully responsive Developer Portfolio website built from scratch. It is developed as part of an **Advanced Frontend Engineering** course curriculum to demonstrate core concepts of component-driven architecture, modular stylesheets, responsive design systems, accessibility, and state management in modern web development.

Built on top of a standard React environment (Webpack and React Scripts, without Vite), the project emphasizes vanilla styling, clean code principles, and optimized performance.

---

## 💎 Core Engineering Features

### 1. Dynamic Theme System (Dark / Light Mode)
- **Zero-Dependency Themes**: Implemented utilizing CSS custom properties (variables) defined at the `:root` level.
- **State Caching**: Utilizes a React state hook synchronized with `localStorage` to persist the user's theme selection across page reloads.
- **CSS Variable Injection**: Dynamically sets the `data-theme` attribute on the `document.documentElement` for seamless layout coloring changes without visual flashing.

### 2. Mobile-First Responsive Layout
- **Vanilla CSS Grid & Flexbox**: Avoided heavy CSS utility frameworks to demonstrate native responsive design principles.
- **Fluid Breakpoints**: Customized media queries catering to standard screen sizes (desktop, tablet, and mobile).
- **Interactive Mobile Menu**: Slide-in mobile navigation drawer toggled via an animated hamburger menu button.

### 3. Viewport Scroll Tracking
- **Scroll Observer Event**: Implemented scroll tracking inside `App.js` that detects the active section inside the viewport and updates the state of the navigation menu in real-time, providing immediate visual feedback as the user navigates.
- **Smooth Navigation**: Utilizes native CSS `scroll-behavior: smooth` combined with element-based scroll targets.

### 4. Interactive Contact Form Handler
- **Asynchronous Feedback**: Form validation and state management covering multiple submission phases (`idle`, `submitting`, `success`, `error`).
- **Interactive Form Inputs**: Beautifully animated borders and focus rings using CSS gradients and glow shadows.

### 5. Technical Asset Management
- **Static Assets**: Integrates downloadable resume files from the `public/` directory via HTML5 download triggers.
- **Inline SVG System**: Uses raw SVG markup directly inside JSX nodes to eliminate network requests, enable hover style injection, and optimize document load speeds.

---

## 📂 Project Architecture

```directory
portfolio/
├── public/
│   ├── favicon.ico
│   ├── index.html                  # Custom title, Google Fonts, and SEO meta tags
│   └── Koshika_Singh_Resume.pdf    # Direct download resume resource
├── src/
│   ├── components/                 # Isolated, reusable presentation components
│   │   ├── About.js                # Professional profile and DIT education timeline
│   │   ├── Certifications.js       # University credentials and DSA achievements
│   │   ├── Contact.js              # State-managed form and social handles
│   │   ├── Experience.js           # Tech club leadership and achievements
│   │   ├── Footer.js               # Copyright details and scroll-to-top button
│   │   ├── Hero.js                 # Landing banner and profile links
│   │   ├── Navbar.js               # Sticky navigation and theme toggles
│   │   ├── Projects.js             # Project card grid with tech stack pills
│   │   └── Skills.js               # Technical skill badges categorized by area
│   ├── App.css                     # Responsive styling, grids, and keyframes
│   ├── App.js                      # Main container with active section and theme logic
│   ├── App.test.js                 # Custom DOM testing configurations
│   ├── index.css                   # Custom font declarations, resets, and theme tokens
│   └── index.js                    # React rendering entrypoint
├── package.json                    # Script listings and dependency mappings
└── README.md                       # Documentation resource
```

---

## 🛠️ Getting Started & Scripts

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Clone this repository to your local directory.
2. Run the following command inside the workspace folder to install required node packages:
   ```bash
   npm install
   ```

### Running the Application Locally
To launch the local Webpack dev server, run:
   ```bash
   npm start
   ```
This starts the application at [http://localhost:3000](http://localhost:3000) and enables Hot Module Replacement (HMR) for instant rendering updates.

### Unit Testing
To run the automated React Testing Library test suite, execute:
   ```bash
   npm test
   ```

### Production Compilation
To compile and build a minified, production-ready static bundle inside the `build/` directory, run:
   ```bash
   npm run build
   ```

---

## 🧪 Testing and Verification
The application includes test coverages built with **Jest** and **React Testing Library**.
The primary verification checks:
1. Successful DOM rendering of the application shell.
2. Rendering validation for critical user-specific details (such as Koshika's profile headers).
