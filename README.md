# terraform-aws-github-explorer

Search any GitHub username and instantly see their profile, stats, and top repositories. Built as a serverless AWS MVP — **Vue 3** (Composition API) frontend, **Node.js Lambda** proxy backend, deployed with **Terraform**.

---

## Architecture

```
┌──────────────────────────────────────────────────────────────┐
│  Browser (localhost:5173)                                    │
│  Vue 3 · Composition API · ref() / computed() signals        │
└──────────────────────┬───────────────────────────────────────┘
                       │ HTTPS
                       ▼
┌──────────────────────────────────────────────────────────────┐
│  AWS API Gateway (HTTP API)                                  │
│  GET /user/{username}                                        │
│  GET /user/{username}/repos                                  │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│  AWS Lambda  (Node.js 20.x · zero npm deps)                 │
│  Proxies api.github.com — adds CORS headers                 │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│  GitHub REST API v3  (public, no API key needed)            │
└──────────────────────────────────────────────────────────────┘
```

## Features

- **Search any GitHub username** — profile photo, name, bio, location, company
- **Follower / following / repo counts** at a glance
- **Top 10 repos** sorted by stars — language, star count, fork count, description
- **Keyboard friendly** — press Enter to search
- **Serverless** — zero servers, scales to zero when idle
- **Zero Lambda dependencies** — uses Node 20's native `fetch()`

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | Vue 3, Composition API (`ref`, `computed`) |
| State | `useGithub()` composable — no Vuex, no Pinia |
| Backend | Node.js 20.x, AWS Lambda |
| API | AWS API Gateway HTTP API v2 |
| External | GitHub REST API v3 (public) |
| IaC | Terraform (~> 5.0 AWS provider) |

---

## Project Structure

```
terraform-aws-github-explorer/
├── infra/
│   ├── main.tf           # Lambda + API GW (no DB needed)
│   ├── variables.tf
│   ├── outputs.tf
│   └── terraform.tfvars
├── backend/
│   └── src/
│       ├── index.js      # Lambda router
│       ├── github.js     # GitHub API fetch helpers
│       └── package.json  # zero dependencies
├── frontend/
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.js
│       ├── App.vue           # search bar + layout
│       ├── github.js         # API_URL config ← paste URL here
│       ├── useGithub.js      # all signals live here
│       └── components/
│           ├── ProfileCard.vue
│           └── RepoList.vue
└── CLAUDE.md
```

---

## Quick Start

### Prerequisites

- [Terraform](https://developer.hashicorp.com/terraform/install) >= 1.5
- [Node.js](https://nodejs.org/) >= 18
- AWS credentials configured (`~/.aws/credentials` or env vars)

### 1. Deploy Backend

```bash
cd infra
terraform init
terraform apply

terraform output api_url   # copy this URL
```

### 2. Configure Frontend

Open [frontend/src/github.js](frontend/src/github.js) and paste the URL:

```javascript
export const API_URL = 'https://YOUR_API_ID.execute-api.REGION.amazonaws.com'
```

### 3. Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Vue 3 Signals Pattern

All reactive state lives in `useGithub()` — Vue's `ref()` and `computed()` are direct equivalents of Angular signals:

```javascript
// useGithub.js
const profile  = ref(null)     // ≈ signal<Profile | null>()
const loading  = ref(false)    // ≈ signal<boolean>()
const hasResult = computed(() => profile.value !== null)  // ≈ computed()

// In templates, refs auto-unwrap — no .value needed:
// v-if="hasResult"  instead of  @if (hasResult())
```

---

## API Reference

| Method | Path | Description |
|---|---|---|
| `GET` | `/user/{username}` | GitHub profile (avatar, bio, stats) |
| `GET` | `/user/{username}/repos` | Top 10 repos sorted by stars |

Rate limit: 60 requests/hour unauthenticated. To raise to 5,000/hr, add a GitHub token:

```hcl
# infra/main.tf — add to Lambda environment variables
environment {
  variables = {
    GITHUB_TOKEN = "ghp_..."
  }
}
```

Then pass it as a header in `backend/src/github.js`:
```javascript
Authorization: `Bearer ${process.env.GITHUB_TOKEN}`
```

---

## Teardown

```bash
cd infra
terraform destroy
```

---

## License

MIT
