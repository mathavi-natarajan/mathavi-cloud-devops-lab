# Mathavi's Cloud & DevOps Lab

A responsive Astro + Tailwind CSS portfolio and technical blog with a dark/light theme switch, project pages, and GitHub Pages deployment.

## Run locally

1. Install Node.js 22 or later.
2. Run `npm install`.
3. Run `npm run dev` and open the URL printed by Astro.
4. Run `npm run build` before deploying.

## Publish for free on GitHub Pages

1. Create a public GitHub repository named `mathavi-cloud-devops-lab`.
2. In `astro.config.mjs`, replace `USERNAME` in `site` with your GitHub username. If you choose a different repository name, also update `base`.
3. Push all files to the `main` branch.
4. In repository **Settings > Pages > Build and deployment**, select **GitHub Actions**.
5. The included workflow deploys on pushes to `main`. Your URL will be `https://USERNAME.github.io/mathavi-cloud-devops-lab/`.

## Customize

- Edit `src/pages/index.astro` for your introduction, skills, and contact details.
- Edit `src/data/projects.js` to change projects; project detail pages are generated automatically.
- Edit `src/data/posts.js` to add articles; blog pages are generated automatically. The initial blog uses structured JavaScript content for simplicity; convert to Astro Content Collections / Markdown as the blog grows.
- Replace placeholder contact text with verified links and add your resume only when ready.
- Do not publish secrets, customer data, or real internal infrastructure diagrams.

## Notes

The three projects are intentionally labeled **Planned**. This starter does not claim they are completed. GitHub Pages hosting can be free for public repositories; AWS infrastructure would be a later, separate project.
