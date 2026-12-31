# Mathavi's Cloud & DevOps Lab

A personal portfolio and technical blog where I document practical cloud engineering, automation, platform work, and lessons learned from infrastructure projects.

I'm **Mathavi Natarajan**. My background spans **AWS, Microsoft Azure, enterprise Linux, Kubernetes, infrastructure as code, and CI/CD**. I built this lab to share useful technical write-ups and develop new hands-on projects outside client environments.

## My background

Some of the work I've been involved in includes:

- **Amazon EKS upgrades:** Upgrading EKS environments with Terraform and running upgrade jobs through Jenkins pipelines.
- **Jenkins deployments:** Using Groovy-based Jenkins pipelines for website deployments.
- **Terraform upgrades:** Working on Terraform version upgrades and related infrastructure changes.
- **Amazon RDS:** Performing RDS upgrade work using AWS Blue/Green Deployments.
- **Microsoft Azure:** Managing Azure cloud infrastructure and contributing to platform engineering activities.
- **Azure DevOps:** Working with CI/CD pipelines and deployments.
- **Linux:** Administering and troubleshooting RHEL/Linux systems, including upgrade and migration work.

These are summaries of professional experience, **not claims that client source code or infrastructure is published here**.

## What you'll find in this lab

- **Technical case studies:** Sanitized explanations of real engineering problems, approaches, checks, and lessons learned.
- **Hands-on projects:** Independently recreated labs with source code and deployment instructions.
- **Technical blog:** Practical notes on AWS, Azure, Linux, Kubernetes, Terraform, and CI/CD.

## Case studies I plan to write

| Topic | What I plan to cover | Publication status |
| --- | --- | --- |
| EKS upgrade with Terraform and Jenkins | Planning, pipeline stages, upgrade checks, validation | Planned write-up; based on professional experience |
| Jenkins/Groovy website deployment | Build and deployment flow, Jenkinsfile structure, verification | Planned recreated example; based on professional experience |
| Amazon RDS Blue/Green upgrade | Preparation, testing, switchover considerations, validation | Planned write-up; based on professional experience |
| Terraform version upgrade | Version compatibility, provider checks, state precautions, testing | Planned write-up; based on professional experience |
| Azure infrastructure and Azure DevOps | Cloud operations, CI/CD deployment patterns, platform engineering lessons | Planned write-up; based on professional experience |
| RHEL upgrades and troubleshooting | Upgrade preparation, troubleshooting, post-upgrade checks | Planned write-up; based on professional experience |

## Personal project roadmap

| Project | Technologies | Status |
| --- | --- | --- |
| This portfolio and its deployment workflow | Astro, Tailwind CSS, GitHub Actions, GitHub Pages | In progress |
| AWS infrastructure automation lab | AWS, Terraform | Planned |
| Azure infrastructure automation lab | Azure, Terraform | Planned |
| Kubernetes application deployment lab | Kubernetes, Amazon EKS | Planned |
| Linux automation exercises | RHEL, Bash | Planned |

As each project is completed, I'll add architecture diagrams, implementation notes, validation evidence, source code, and lessons learned. Project pages currently marked **Planned** are not completed deployments.

## Website stack

This portfolio is built with:

- **Astro** for the static site
- **Tailwind CSS** for styling
- **JavaScript** for the initial project and blog content
- **GitHub** for source control
- **GitHub Actions** for the deployment workflow
- **GitHub Pages** for the intended initial hosting

The website includes a homepage, project pages, a technical blog, and a dark/light theme switch.

## Run locally

Install Node.js 22 or later, then run:

```bash
npm install
npm run dev
```

To check the production build:

```bash
npm run build
```

## Publish with GitHub Pages

1. In `astro.config.mjs`, set `site` to `https://mathavi-natarajan.github.io` and keep `base` as `/mathavi-cloud-devops-lab`.
2. Push changes to `main`.
3. In **Settings > Pages**, select **GitHub Actions** as the deployment source.
4. Check **Actions** and confirm the workflow succeeds.

**Intended website address (once deployed):**  
https://mathavi-natarajan.github.io/mathavi-cloud-devops-lab/

## Repository layout

```text
src/
  data/       Project and blog content
  layouts/    Shared page layout
  pages/      Homepage, projects, and blog
  styles/     Site styles
.github/
  workflows/  GitHub Pages deployment workflow
```

## A note on client work

Professional experience is described at a high level. Any examples based on client projects will be **recreated or sanitized** to avoid exposing credentials, internal architecture, confidential code, or customer information.

## Connect

- [GitHub profile](https://github.com/mathavi-natarajan)
- [Portfolio repository](https://github.com/mathavi-natarajan/mathavi-cloud-devops-lab)

This is an evolving lab. I'll update it as I publish and validate new work.
