# Dotbrand Social Post Generator - Development Guidelines

## Project Overview
A Next.js web application that generates platform-optimized social media posts for Facebook, Instagram, Threads, and LinkedIn using Claude API.

## Tech Stack
- **Frontend**: React with Next.js 14
- **Backend**: Next.js API Routes
- **LLM**: Anthropic Claude API
- **Styling**: Tailwind CSS
- **Deployment**: Vercel/Netlify ready

## Key Features
1. Multi-platform content generation (Facebook, Instagram, Threads, LinkedIn)
2. Support for text, image, and video metadata input
3. AI-powered content optimization using Claude
4. Responsive, user-friendly UI
5. Copy-to-clipboard functionality for each platform version

## Project Structure
```
src/
├── app/              # Next.js app directory
├── components/       # React components
├── lib/             # Utility functions and API clients
└── styles/          # CSS and styling
public/              # Static assets
```

## Development Rules
- Use TypeScript for type safety
- Implement proper error handling for API calls
- Ensure responsive design with Tailwind CSS
- Keep components modular and reusable
- Document API endpoints clearly
- Test with actual Claude API before deployment

## Deployment
- Vercel deployment: `vercel deploy`
- Netlify deployment: Connect GitHub repository
- Ensure ANTHROPIC_API_KEY is set in environment variables
