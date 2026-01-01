# TaskFlow - Streamlined Task Management

A modern, intuitive task management application built with React + Vite, designed for busy professionals who need to stay organized without complexity.

## Features

- **Quick Task Entry**: Add tasks instantly with minimal friction
- **Smart Organization**: Categorize tasks by Work, Personal, Shopping, and Health
- **Priority Management**: Visual priority indicators (low, medium, high)
- **Due Date Tracking**: Set and track due dates with calendar integration
- **Today & Upcoming Views**: Focused views for immediate and future tasks
- **Search & Filter**: Quickly find tasks with powerful search and filtering
- **Task Completion**: Satisfying checkbox animations with completion tracking
- **Responsive Design**: Seamless experience across all devices

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- date-fns
- Lucide React Icons

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173 in your browser

## Project Structure

```
src/
├── components/
│   ├── atoms/          # Basic UI components
│   ├── molecules/      # Composite components
│   ├── organisms/      # Complex components
│   ├── pages/          # Page components
│   └── ui/             # State components
├── services/           # API and data services
│   ├── api/
│   └── mockData/
├── router/             # Route configuration
└── utils/              # Utility functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### Task Management
- Create, edit, and delete tasks
- Mark tasks as complete with satisfying animations
- Reorder tasks with drag-and-drop (future enhancement)
- Add detailed descriptions and notes

### Organization
- Four default categories: Work, Personal, Shopping, Health
- Custom category creation (future enhancement)
- Color-coded category badges
- Priority indicators with visual distinction

### Views
- **All Tasks**: Complete overview of all tasks
- **Today**: Tasks due today
- **Upcoming**: Future tasks organized by date
- **Categories**: Filter by specific categories

### Search & Filter
- Full-text search across titles and descriptions
- Filter by status (all, active, completed)
- Quick category navigation

## License

MIT License - feel free to use this project for personal or commercial purposes.