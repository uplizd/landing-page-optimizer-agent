# Contributing

Thanks for contributing to **Landing Page Optimizer Agent**.

```bash
git clone https://github.com/YOUR_ORG/landing-page-optimizer-agent.git
cd landing-page-optimizer-agent
cp .env.example .env
npm run install:all
npm run dev
```

## Guidelines

- Small, focused components
- Secrets only in `.env` (never committed)
- Prefer CSS variables from `global.css` / `components.css`

## PR checklist

- [ ] `cd web && npm run build` succeeds
- [ ] No `.env` in commits
- [ ] Clear PR description
