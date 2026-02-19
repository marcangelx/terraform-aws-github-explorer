<script setup>
defineProps({
  repos: { type: Array, required: true },
})
</script>

<template>
  <section class="repo-section">
    <h3 class="section-title">Top Repositories <span class="count">{{ repos.length }}</span></h3>

    <div v-if="repos.length === 0" class="empty">No public repositories.</div>

    <div class="repo-grid">
      <a
        v-for="repo in repos"
        :key="repo.id"
        :href="repo.html_url"
        target="_blank"
        class="repo-card"
      >
        <div class="repo-header">
          <span class="repo-name">{{ repo.name }}</span>
          <span v-if="repo.fork" class="fork-badge">fork</span>
        </div>

        <p v-if="repo.description" class="repo-desc">{{ repo.description }}</p>

        <div class="repo-meta">
          <span v-if="repo.language" class="lang">{{ repo.language }}</span>
          <span class="stars">⭐ {{ repo.stargazers_count.toLocaleString() }}</span>
          <span class="forks">🍴 {{ repo.forks_count.toLocaleString() }}</span>
        </div>
      </a>
    </div>
  </section>
</template>
