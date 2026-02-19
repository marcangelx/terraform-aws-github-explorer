const BASE = 'https://api.github.com';

const HEADERS = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'terraform-aws-github-explorer',
};

async function getUser(username) {
  const res = await fetch(`${BASE}/users/${username}`, { headers: HEADERS });
  if (res.status === 404) throw new Error(`User "${username}" not found`);
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json();
}

async function getRepos(username) {
  const res = await fetch(
    `${BASE}/users/${username}/repos?sort=stars&direction=desc&per_page=10`,
    { headers: HEADERS }
  );
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json();
}

module.exports = { getUser, getRepos };
