<script setup>
import { useGithub } from './useGithub.js'
import ProfileCard from './components/ProfileCard.vue'
import RepoList from './components/RepoList.vue'

const { username, profile, repos, loading, error, hasResult, search, clear } = useGithub()

function onKeydown(e) {
  if (e.key === 'Enter') search()
}
</script>

<template>
  <div class="page">
    <header class="header">
      <h1 class="logo">GitHub Explorer</h1>
      <p class="subtitle">Search any GitHub username to see their profile and top repos</p>

      <div class="search-row">
        <input
          v-model="username"
          class="search-input"
          placeholder="e.g. torvalds, marcangelx…"
          autocomplete="off"
          @keydown="onKeydown"
        />
        <button class="btn-primary" :disabled="!username.trim() || loading" @click="search">
          {{ loading ? 'Searching…' : 'Search' }}
        </button>
        <button v-if="hasResult" class="btn-ghost" @click="clear">Clear</button>
      </div>
    </header>

    <main class="content">
      <div v-if="loading" class="state-msg">Loading…</div>

      <div v-else-if="error" class="state-msg error">{{ error }}</div>

      <template v-else-if="hasResult">
        <ProfileCard :profile="profile" />
        <RepoList :repos="repos" />
      </template>

      <div v-else class="state-msg hint">
        Enter a GitHub username and press <kbd>Enter</kbd>
      </div>
    </main>
  </div>
</template>
