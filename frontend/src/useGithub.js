import { ref, computed } from 'vue'
import { fetchProfile, fetchRepos } from './github.js'

// Composable — Vue's equivalent of an Angular service with signals.
// ref()      ≈ signal<T>()
// computed() ≈ computed(() => ...)
// .value     ≈ signal() call in template / ()
export function useGithub() {
  // ── State (signals) ────────────────────────────────────────────────────
  const username = ref('')
  const profile  = ref(null)
  const repos    = ref([])
  const loading  = ref(false)
  const error    = ref(null)

  // ── Derived (computed signals) ──────────────────────────────────────────
  const hasResult = computed(() => profile.value !== null)
  const repoCount = computed(() => repos.value.length)

  // ── Actions ────────────────────────────────────────────────────────────
  async function search() {
    if (!username.value.trim()) return

    loading.value = true
    error.value   = null
    profile.value = null
    repos.value   = []

    try {
      const [p, r] = await Promise.all([
        fetchProfile(username.value.trim()),
        fetchRepos(username.value.trim()),
      ])
      profile.value = p
      repos.value   = r
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  function clear() {
    username.value = ''
    profile.value  = null
    repos.value    = []
    error.value    = null
  }

  return { username, profile, repos, loading, error, hasResult, repoCount, search, clear }
}
