---
name: terraform-aws-github-explorer
description: |
  GitHub Profile Explorer: Vue 3 (Composition API / ref+computed signals) frontend
  + Node.js Lambda backend proxying GitHub REST API, deployed via Terraform.
version: 1.0.0
category: infrastructure
tags: [terraform, aws, vue3, signals, lambda, github-api]
allowed-tools: [Bash, Terraform CLI, Grep, Glob]
---

## Project Structure
- `infra/`      — Terraform: Lambda + API Gateway (no database — read-only API)
- `backend/src/` — Lambda handler (Node.js, zero npm deps): proxies api.github.com
- `frontend/src/` — Vue 3 app with Composition API (ref, computed, reactive)

## API
| Method | Path                    | Action                  |
|--------|-------------------------|-------------------------|
| GET    | /user/{username}        | GitHub profile          |
| GET    | /user/{username}/repos  | Top repos (by stars)    |

## Vue 3 Signals Pattern
```javascript
// useGithub.js
const profile = ref(null)          // signal<Profile | null>
const loading = ref(false)         // signal<boolean>
const hasResult = computed(() => profile.value !== null)  // computed
```
All state lives in `useGithub()` composable. Components destructure and use directly in templates.
In Vue templates, refs are auto-unwrapped (no .value needed).

## Operational Rules
- Always run `terraform init` before plan/apply.
- Never apply without showing a plan summary first.
- Backend has zero npm deps (uses Node 20 native fetch) — no npm install needed.
- After changing backend code: `terraform apply` (re-zips automatically).
- After changing frontend: Vite HMR picks up changes automatically.

## Quick Reference
```bash
# Deploy backend
cd infra
terraform init && terraform apply -auto-approve
terraform output api_url   # paste into frontend/src/github.js

# Run frontend
cd ../frontend && npm install && npm run dev
```

## Safety
- Do not run `terraform destroy` without explicit confirmation.
- GitHub API: 60 unauthenticated requests/hour per IP. Add a GH token as Lambda env var to raise to 5000/hr.
