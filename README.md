# Dinesh P — Full Stack Software Engineer Portfolio

Personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Architecture

- `src/data/`: Structured content files (`profile.ts`, `skills.ts`, `experience.ts`, `projects.ts`, `education.ts`, `certifications.ts`) separated from UI components.
- `src/components/sections/`: Modular page sections (`Hero`, `About`, `Skills`, `Experience`, `Projects`, `Education`, `Certifications`, `Contact`).
- `src/components/navigation/CommandPalette.tsx`: Keyboard-accessible (`Ctrl+K` / `Cmd+K`) quick navigation and action palette.
- `src/components/ui/ProjectDiagram.tsx`: Conceptual CSS/SVG system architecture schematics for each enterprise project.

## Local Development

```bash
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` if you want to connect a live form backend (such as Formspree):

```bash
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

If `VITE_FORMSPREE_ENDPOINT` is not set, the contact form validates all fields and opens a pre-filled `mailto:` draft.

## Production Build & Quality Checks

```bash
npm run build
npm run lint
```

## Deployment (Vercel / Netlify)

- **Vercel**: Connect the repository, keep the Vite framework preset (`npm run build`, output directory `dist`), and add `VITE_FORMSPREE_ENDPOINT` in Project Environment Variables if desired. `vercel.json` is included.
- **Netlify**: Set build command to `npm run build` and publish directory to `dist`.
