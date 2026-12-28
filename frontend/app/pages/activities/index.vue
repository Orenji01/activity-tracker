<script setup lang="ts">
interface Activity {
  id: number;
  title: string;
  startsAt: string;
  endsAt: string;
}

const {
  data: activities,
  status,
  error,
} = await useFetch<Activity[]>("http://localhost:3001/api/activities");

const dateFormatter = new Intl.DateTimeFormat("sv-SE", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "Europe/Stockholm",
});

function formatDateTime(value: string) {
  return dateFormatter.format(new Date(value));
}
</script>

<template>
  <h1>Aktiviteter</h1>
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
</template>
