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

console.log(error.value);
</script>

<template>
  <h1>Aktiviteter</h1>
  <p v-if="status === 'pending'">Laddar...</p>
  <p v-else-if="error">Kunde inte hämta Aktiviteter</p>
  <p v-else-if="activities?.length === 0"></p>
  <ul v-else>
    <li v-for="activity in activities" :key="activity.id">
      {{ activity.title }}, {{ activity.startsAt }} - {{ activity.endsAt }}
    </li>
  </ul>
</template>
