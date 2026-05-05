# NeoStudent Profile Generator

A vibrant neobrutalist student profile generator built with Next.js 16 and TypeScript. Generate bold, colorful student profiles with thick borders and striking typography.

## Features

✨ **Neobrutalist Design** - Bold thick borders, vibrant colors, and unapologetic aesthetics
📸 **Profile Generation** - Create dynamic student profiles with custom images and skills
🎨 **Responsive UI** - Fully responsive design that works on all devices
⚡ **Performance** - Built with Next.js 16 for optimal performance and server-side rendering
🗄️ **Database Ready** - PostgreSQL integration with Drizzle ORM for data persistence
🔒 **Type Safe** - Full TypeScript support for robust code quality

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4, PostCSS
- **Database**: PostgreSQL with Drizzle ORM
- **Linting**: ESLint
- **Runtime**: Node.js (pg driver)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 12+
- Environment variables configured

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
# Create a .env.local file with your database configuration
# DATABASE_URL=postgresql://user:password@localhost:5432/neostudent

# Run migrations (if any)
npm run migrate

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Project Structure

```
src/
├── app/              # Next.js app directory
│   ├── api/          # API routes
│   ├── page.tsx      # Home page (form)
│   ├── profile/      # Profile display page
│   ├── layout.tsx    # Root layout
│   └── globals.css   # Global styles
├── components/       # Reusable components
├── db/              # Database configuration and schema
└── types/           # TypeScript type definitions
```

## Usage

1. Navigate to the home page
2. Fill out the student profile form with:
   - Name
   - Age
   - Course
   - Bio
   - Skills (comma-separated)
   - Profile image (optional)
3. Click "Generate Profile"
4. View your bold, neobrutalist profile!
5. Share the profile URL or create another one

## Environment Variables

Create a `.env.local` file in the root directory:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/neostudent
```

## Database Schema

The project uses Drizzle ORM with PostgreSQL. Profiles include:

- `id` - Unique profile identifier
- `name` - Student name
- `age` - Student age
- `course` - Course/program name
- `bio` - Student biography
- `skills` - Array of skills
- `profileImageUrl` - URL to profile image
- `createdAt` - Timestamp

## Design Philosophy

This project embraces neobrutalism with:
- Bold, thick borders (3-5px)
- Vibrant, contrasting colors
- Large, assertive typography
- Unapologetic visual hierarchy
- Playful decorative shapes
- Authentic, raw aesthetics

## Contributing

Contributions are welcome! Please ensure:
- Code passes ESLint checks
- TypeScript types are properly defined
- Changes maintain the neobrutalist design language

## License

MIT

## Credits

Built with ❤️ and thick borders.
# profile-gen
