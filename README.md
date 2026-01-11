# Zenith - The Art of Welcome

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cgironda/zenith-the-art-of-welcome)

Zenith is a visually breathtaking, minimalist single-page application designed to master the art of the 'First Impression'. While the functional requirement is simple—displaying a welcome message—the execution serves as a showcase of modern UI/UX principles, featuring fluid animations, ambient lighting effects, and interactive typography.

This project serves as a perfect boilerplate for high-end landing pages, greeting users with a dynamic message that adapts to the time of day, accompanied by a soothing, generative ambient background that shifts colors subtly.

## Features

- **Breathing Hero Section**: A welcome message that elegantly fades in with staggered typography animations.
- **Interactive Ambient Background**: CSS-based aurora and mesh gradients that react to mouse movement (parallax effect).
- **Micro-Interactions**: A 'Get Started' call-to-action that blooms with a ripple effect upon interaction.
- **Glassmorphism UI**: Minimalist footer and navigation elements with modern blur effects.
- **Responsive Design**: Flawless layout across all device sizes, from mobile to ultra-wide monitors.
- **Edge-Ready**: Built on Cloudflare Workers for instant global availability.

## Tech Stack

This project is built with a modern, performance-focused stack:

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS v3
- **UI Components**: Shadcn UI (Radix Primitives)
- **Animations**: Framer Motion & CSS Keyframes
- **State Management**: Zustand
- **Backend/Edge**: Cloudflare Workers with Hono
- **Language**: TypeScript
- **Package Manager**: Bun

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0.0 or higher)
- Node.js (optional, but recommended for compatibility)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd zenith-welcome
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

### Development

To start the development server with hot reload:

```bash
bun run dev
```

This will start the Vite server, typically available at `http://localhost:5173`.

### Backend Development

The project includes a Cloudflare Worker backend located in the `worker/` directory. The development server proxies API requests to the worker configuration.

## Project Structure

- `src/`: Frontend source code
  - `components/`: Reusable UI components (Shadcn & Custom)
  - `pages/`: Application views
  - `hooks/`: Custom React hooks
  - `lib/`: Utilities and helper functions
- `worker/`: Cloudflare Worker source code
  - `index.ts`: Main entry point
  - `userRoutes.ts`: API route definitions

## Deployment

This project is optimized for deployment on Cloudflare Workers.

### One-Click Deployment

You can deploy this project instantly using the button below:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cgironda/zenith-the-art-of-welcome)

### Manual Deployment

To deploy manually using the command line:

1. Authenticate with Cloudflare:
   ```bash
   npx wrangler login
   ```

2. Build and deploy:
   ```bash
   bun run deploy
   ```

This command builds the frontend assets and deploys the worker to your Cloudflare account.

## License

This project is open source and available under the MIT License.