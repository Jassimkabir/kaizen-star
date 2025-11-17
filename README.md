# Kaizen Star

A modern, full-stack dashboard application built with React Router, featuring a clean UI with shadcn components and Tailwind CSS.

## 🚀 Features

- **Server-Side Rendering (SSR)** - Fast initial page loads with React Router v7
- **Hot Module Replacement (HMR)** - Instant updates during development
- **TypeScript** - Full type safety throughout the application
- **Modern UI** - Built with shadcn/ui components and Tailwind CSS
- **Dark Theme** - Beautiful dark theme by default with theme switching support
- **Responsive Design** - Mobile-first design that works on all devices
- **Dashboard Views** - Multiple views including Recent Activities, Statistics Summary, Notifications, and User Tasks

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v18 or higher recommended)
- **npm**, **yarn**, **pnpm**, or **bun** (package manager)

You can verify your Node.js installation by running:

```bash
node --version
```

## 🛠️ Installation

1. **Clone the repository** (if you haven't already):

   ```bash
   git clone <repository-url>
   cd kaizen
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

   Or if you're using a different package manager:

   ```bash
   # Using yarn
   yarn install

   # Using pnpm
   pnpm install

   # Using bun
   bun install
   ```

## 🏃 Running the Project

### Development Mode

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

The dev server includes:

- ⚡ Hot Module Replacement (HMR) for instant updates
- 🔍 Source maps for debugging
- 📝 TypeScript type checking

### Production Build

To create an optimized production build:

```bash
npm run build
```

This will create a `build/` directory with:

- `client/` - Static assets optimized for production
- `server/` - Server-side code for SSR

### Running Production Build

After building, you can run the production server:

```bash
npm start
```

This will start the production server using the built files.

### Type Checking

To run TypeScript type checking without building:

```bash
npm run typecheck
```

## 📁 Project Structure

```
kaizen/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── shared/         # Shared components (header, sidebar)
│   │   ├── ui/             # shadcn UI components
│   │   └── theme/          # Theme provider
│   ├── pages/              # Page components
│   │   ├── home/          # Home page with dashboard views
│   │   └── design-and-decision/
│   ├── routes/             # Route definitions
│   ├── api/                # API utilities and mock data
│   ├── root.tsx            # Root layout component
│   └── app.css             # Global styles
├── public/                  # Static assets
├── build/                   # Production build output (generated)
├── package.json
├── react-router.config.ts   # React Router configuration
├── vite.config.ts          # Vite configuration
└── tsconfig.json           # TypeScript configuration
```

## 🎨 Styling

This project uses:

- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components built on Radix UI
- **Lucide React** - Beautiful icon library

The theme configuration is located in `components.json` and uses CSS variables for theming.

## 📦 Available Scripts

| Script              | Description                       |
| ------------------- | --------------------------------- |
| `npm run dev`       | Start development server with HMR |
| `npm run build`     | Create production build           |
| `npm start`         | Run production server             |
| `npm run typecheck` | Run TypeScript type checking      |

## 🔧 Configuration

### React Router Configuration

The React Router configuration is in `react-router.config.ts`. Currently configured with:

- Server-side rendering enabled (`ssr: true`)

### Vite Configuration

The Vite configuration in `vite.config.ts` includes:

- React Router plugin
- Tailwind CSS plugin
- TypeScript path aliases support

## 🌐 Environment Variables

If you need to configure environment variables, create a `.env` file in the root directory. React Router supports environment variables prefixed with `VITE_` for client-side access.

## 📖 Additional Resources

- [React Router Documentation](https://reactrouter.com/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
