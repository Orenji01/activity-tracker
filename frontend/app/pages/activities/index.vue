<script setup lang="ts">
import type { Activity } from "../../../interfaces/activities";

const {
  data: activities,
  status,
  error,
} = await useFetch<Activity[]>("http://localhost:3001/api/activities");

const { search, filteredActivities } = useActivitySearch(activities);
</script>

<template>
  <main>
    <h2>Aktiviteter</h2>
    <input
      id="filter"
      v-model="search"
      type="text"
      placeholder="Sök efter aktivitet"
    />
    <label for="filter">Aktivitetsfilter</label>
    <p>Här ser du kommande och genomförda aktiviteter</p>
    <p v-if="status === 'pending'">Laddar...</p>
    <p v-else-if="error">Kunde inte hämta aktiviteter</p>
    <p v-else-if="activities?.length === 0">Finns inga aktiviteter</p>
    <p v-else-if="filteredActivities.length === 0">
      Inga aktiviteter matchar din sökning
    </p>
    <ul v-else>
      <li v-for="activity in filteredActivities" :key="activity.id">
        <NuxtLink :to="`/activities/${activity.id}`"
          >{{ activity.title }}, {{ formatDateTime(activity.startsAt) }} -
          {{ formatDateTime(activity.endsAt) }}</NuxtLink
        >
      </li>
    </ul>
  </main>
</template>
