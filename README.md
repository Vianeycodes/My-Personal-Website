# Vianey Jimenez Portfolio



Live link

https://my-personal-website-psxl1kimy-vianey.vercel.app/




A GitHub- and AI-studio-inspired portfolio built with Next.js, TypeScript, Framer Motion, and EmailJS.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## EmailJS setup

1. Create a free EmailJS account.
2. Add an email service and a template.
3. Use these template variables: `from_name`, `reply_to`, `company`, `budget`, `timeline`, `project_type`, `message`.
4. Add your IDs to `.env.local`.

## Scheduling

Create a free Cal.com event and place its URL in `NEXT_PUBLIC_CAL_URL`.

## Deploy

Push this folder to a GitHub repository, import it into Vercel, and add the environment variables in Vercel project settings.
