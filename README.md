# Hussaini Automations — Website

Next.js (App Router) + TypeScript + Tailwind CSS v4, deployed on Vercel.

## Run
```
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Environment variables (Vercel → Settings → Environment Variables)
| Name | Purpose |
|---|---|
| `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` | Enable the enquiry form (sends via Resend). `ENQUIRY_TO_EMAIL` optional, defaults to hello@hussainiautomations.com. Without these the form shows a WhatsApp/email fallback. |
| `ADMIN_PASSWORD`, `SESSION_SECRET` | Project Manager login (`/project-manager`). |
| `GITHUB_TOKEN`, `GITHUB_REPO`, `GITHUB_BRANCH` | Lets the Project Manager publish `public/projects.json`. |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (default https://hussainiautomations.com). |

## Editing content
- Case studies: `src/content/case-studies.ts` (add an object to add a project; fields left out are not shown).
- Projects added in `/project-manager` appear automatically after the featured case studies.
- Contact details, founder profile link: `src/lib/site.ts`.
- Sections: `src/components/*`, in order of `src/app/page.tsx`.
