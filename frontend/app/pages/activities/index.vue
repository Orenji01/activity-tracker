<script setup lang="ts">
import type { Activity } from "../../../interfaces/activities";

const {
  data: activities,
  status,
  error,
} = await useFetch<Activity[]>("http://localhost:3001/api/activities");
</script>

<template>
  <main>
    <h2>Aktiviteter</h2>
    <p>Här ser du kommande och genomförda aktiviteter</p>
    <p v-if="status === 'pending'">Laddar...</p>
    <p v-else-if="error">Kunde inte hämta aktiviteter</p>
    <p v-else-if="activities?.length === 0">Finns inga aktiviteter</p>
    <ul v-else>
      <li v-for="activity in activities" :key="activity.id">
        <NuxtLink :to="`/activities/${activity.id}`"
          >{{ activity.title }}, {{ formatDateTime(activity.startsAt) }} -
          {{ formatDateTime(activity.endsAt) }}</NuxtLink
        >
      </li>
    </ul>
  </main>
</template>
