// ⚠️ After running `terraform apply`, paste the api_url output here.
// Run: terraform -chdir=../infra output -raw api_url
export const API_URL = 'https://1e1g4vldma.execute-api.ap-southeast-1.amazonaws.com'

export async function fetchProfile(username) {
  const res = await fetch(`${API_URL}/user/${username}`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Failed to fetch profile')
  return data
}

export async function fetchRepos(username) {
  const res = await fetch(`${API_URL}/user/${username}/repos`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Failed to fetch repos')
  return data
}
