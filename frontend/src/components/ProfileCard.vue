<script setup>
defineProps({
  profile: { type: Object, required: true },
})
</script>

<template>
  <div class="profile-card">
    <img :src="profile.avatar_url" :alt="profile.login" class="avatar" />

    <div class="profile-info">
      <div class="profile-name">
        <h2>{{ profile.name || profile.login }}</h2>
        <a :href="profile.html_url" target="_blank" class="gh-link">@{{ profile.login }}</a>
      </div>

      <p v-if="profile.bio" class="bio">{{ profile.bio }}</p>

      <div class="stats">
        <span class="stat">
          <strong>{{ profile.public_repos }}</strong> repos
        </span>
        <span class="stat">
          <strong>{{ profile.followers.toLocaleString() }}</strong> followers
        </span>
        <span class="stat">
          <strong>{{ profile.following }}</strong> following
        </span>
        <span v-if="profile.location" class="stat">
          📍 {{ profile.location }}
        </span>
        <span v-if="profile.company" class="stat">
          🏢 {{ profile.company }}
        </span>
      </div>
    </div>
  </div>
</template>
