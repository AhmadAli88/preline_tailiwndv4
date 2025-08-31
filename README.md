# Preline UI Test Project

A modern React application built with Vite, Tailwind CSS v4, and Preline UI components for testing and development purposes.

## 🚀 Tech Stack

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **Tailwind CSS v4** - Latest utility-first CSS framework
- **Preline UI** - Premium UI components library
- **ESLint** - Code linting and quality assurance

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher recommended)
- npm or yarn package manager

## 🛠️ Installation & Setup

1. **Clone or download the project**
   ```bash
   cd preline-ui-test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The app will automatically reload when you make changes

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production-ready application |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## 📁 Project Structure

```
preline-ui-test/
├── public/           # Static assets
├── src/
│   ├── assets/       # Images, icons, etc.
│   ├── Accordian.jsx # Accordion component example
│   ├── Modal.jsx     # Modal component example
│   ├── App.jsx       # Main application component
│   ├── App.css       # Application styles
│   ├── index.css     # Global styles & Tailwind imports
│   └── main.jsx      # Application entry point
├── package.json      # Dependencies and scripts
├── vite.config.js    # Vite configuration
└── eslint.config.js  # ESLint configuration
```

## 🎨 Using Preline UI Components

This project demonstrates various Preline UI components:

### Accordion Component
- Located in `src/Accordian.jsx`
- Shows collapsible content sections

### Modal Component
- Located in `src/Modal.jsx`
- Demonstrates popup/overlay functionality

### Adding New Components
1. Create component file in `src/`
2. Import Preline UI classes and functionality
3. Ensure proper Tailwind CSS classes are applied
4. Import and use in `App.jsx`

## 🔧 Configuration

### Tailwind CSS v4
- Configuration handled through Vite plugin
- Custom styles can be added to `src/index.css`

### Preline UI
- Pre-configured and ready to use
- Follow [Preline documentation](https://preline.co/docs) for component usage
- Installation guide: [Medium Article](https://medium.com/@rkfarhansadik/install-preline-ui-on-react-with-vite-8ae80726c234)

## 📝 Development Guidelines

### Code Style
- Follow ESLint rules configured in the project
- Use functional components with hooks
- Maintain consistent file naming (PascalCase for components)

### Best Practices
- Keep components small and focused
- Use Tailwind utility classes for styling
- Test components thoroughly before committing
- Run `npm run lint` before submitting code

### Adding Dependencies
```bash
npm install <package-name>
```

## 🔍 Troubleshooting

### Common Issues
1. **Development server won't start**: Check if port 5173 is available
2. **Styles not loading**: Ensure Tailwind CSS is properly configured
3. **ESLint errors**: Run `npm run lint` and fix reported issues

### Getting Help
- Check Preline UI [documentation](https://preline.co/docs)
- Review Vite [documentation](https://vitejs.dev/)
- Consult Tailwind CSS [documentation](https://tailwindcss.com/)

## 📄 License

This project is for testing and development purposes.
