# Doodle Book - React Edition 🎨

A beautiful, cartoonish note-taking app with state management and playful animations. Your notes are saved locally and can be exported/imported for backup.

## Features

- ✨ **Beautiful Cartoonish Design** - Hand-drawn aesthetic with playful colors and animations
- 📝 **Rich Note Taking** - Create notes with titles, content, and custom colors
- 🎯 **Checklists** - Use `[ ]` syntax to create tickable items
- 🏷️ **Tags** - Organize notes with `#hashtags`
- ⭐ **Pinning** - Pin important notes to the top
- 🔍 **Search** - Find notes quickly
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📤 **Export/Import** - Backup your notes as JSON
- 🎭 **Confetti** - Celebrate when you complete checklists!
- 📱 **Responsive** - Works on desktop and mobile

## Tech Stack

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Zustand** - Lightweight state management
- **React Hot Toast** - Beautiful notifications

## Getting Started

### Prerequisites

- Node.js 18+ installed

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect the Vite configuration
4. Deploy!

The app uses localStorage for persistence, so it works immediately without any backend setup.

### Cloud Sync (Optional)

For cloud sync across devices, you can integrate Supabase:

1. Create a Supabase project at https://supabase.com
2. Copy your project URL and anon key
3. Create a `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the SQL setup script in Supabase SQL editor (see `supabase-setup.sql`)

## Keyboard Shortcuts

- `N` - New page
- `/` - Focus search
- `?` - Show help
- `Alt + ↑/↓` - Navigate between pages

## License

MIT

---

Made with ❤️ and lots of doodles
