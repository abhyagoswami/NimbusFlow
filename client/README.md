# NimbusFlow Client

A React + TypeScript frontend application for event management and floorplan design, built with Vite and featuring a modern UI with shadcn/ui components.

## Prerequisites

- Node.js 18+
- npm or yarn
- Backend API server (for API mode)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:3000
VITE_USE_STATIC_DATA=false
```

**Environment Variables:**

- `VITE_API_BASE_URL`: Backend API server URL
- `VITE_USE_STATIC_DATA`: Set to `true` for static mode, `false` for API mode

### 3. Generate Static Data (Optional)

If using static mode or need sample data:

```bash
npm run generate:data
```

This generates sample data for:

- Projects (`src/data/projects.json`)
- Guests (`src/data/guests.json`)
- Activities (`src/data/activities.json`)
- People (`src/data/people.json`)

## Development

### Start Development Server

**API Mode (default):**

```bash
npm run dev
```

**Static Data Mode:**

```bash
npm run dev:static
```

The application will be available at `http://localhost:5173`

### Data Generation Scripts

Generate specific data types:

```bash
npm run generate:projects    # Generate sample projects
npm run generate:guests      # Generate sample guests
npm run generate:activities  # Generate sample activities
npm run generate:people      # Generate sample people
```

### Code Quality

```bash
npm run lint      # Run ESLint
npm run format    # Format code with Prettier
```

## Build

### Production Build

**API Mode:**

```bash
npm run build
```

**Static Mode:**

```bash
npm run build:static
```

### Preview Build

```bash
npm run preview
```

## Architecture

### Data Modes

The application supports two data modes:

1. **API Mode**: Fetches data from backend API
2. **Static Mode**: Uses locally generated JSON files

### Project Structure

```
src/
├── api/           # API layer for HTTP requests
├── components/    # Reusable UI components
├── config/        # Environment configuration
├── data/          # Static JSON data files
├── hooks/         # React Query hooks
├── pages/         # Page components
├── scripts/       # Data generation scripts
├── services/      # Data service layer
└── types/         # TypeScript type definitions
```

### Key Features

- React Query for data fetching and caching
- shadcn/ui component library
- TypeScript for type safety
- Tailwind CSS for styling
- React Router for navigation
- Environment-based configuration

## Data Flow

1. **Service Layer** (`src/services/`) - Determines data source (API vs static)
2. **API Layer** (`src/api/`) - Handles HTTP requests
3. **Hooks** (`src/hooks/`) - React Query integration
4. **Components** - UI rendering with loading/error states

## Troubleshooting

### Static Mode Not Working

- Ensure `VITE_USE_STATIC_DATA=true` in `.env`
- Run `npm run generate:data` to create data files
- Use `npm run dev:static` command

### API Connection Issues

- Verify `VITE_API_BASE_URL` points to running backend
- Check backend server is running on specified port
- Ensure CORS is configured on backend
