# Marketing Command Center

World-class AI-powered marketing operations platform with Apple-inspired design.

## Features

- ✨ **11 AI Marketing Agents** - Manage specialized AI agents with editable prompts
- 🔄 **4-Lane Workflow Board** - Visual kanban for Discovery → Production → Review → Launch
- 📚 **Documentation Hub** - Centralized knowledge base with 6 core documents
- 📊 **Real-time Analytics** - Live KPIs and performance metrics
- ✍️ **Content Studio** - AI-powered content generation with GPT-4
- 🔌 **Integrations** - GitHub, Supabase, Vercel, OpenAI fully integrated

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with glassmorphism design
- **Database**: Supabase (PostgreSQL + Auth + Storage)
- **AI**: OpenAI API (GPT-4/5)
- **Deployment**: Vercel

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

Then edit `.env.local` with your credentials.

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Required environment variables:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key (server-side only)
- `OPENAI_API_KEY` - OpenAI API key for GPT-4/5
- `GITHUB_ACCESS_TOKEN` - GitHub personal access token
- `VERCEL_TOKEN` - Vercel API token

## Database Setup

1. Create a new Supabase project
2. Run the schema migration:
```sql
-- Run the contents of lib/supabase/schema.sql
```
3. Seed the AI agents:
```sql
-- Run the contents of lib/supabase/seed-agents.sql
```

## Deployment

Deploy to Vercel:

```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## Team

Built by an elite development team:
- Sarah Chen - Lead Architect & Full-Stack Engineer
- Marcus Rodriguez - Frontend Specialist & UX Engineer
- Dr. Amara Okonkwo - Backend & Data Engineer
- Kai Nakamura - AI/ML Integration Engineer
- Elena Popov - DevOps & Platform Engineer
- James O'Brien - QA & Testing Lead

## License

Private - Scam Dunk Internal Use Only
