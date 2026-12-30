<script setup lang="ts">
import type { Activity } from "../../../interfaces/activities";

const route = useRoute();

const activityId = route.params.id;

const {
  data: activity,
  status,
  error,
} = await useFetch<Activity>(
  `http://localhost:3001/api/activities/${activityId}`,
);
</script>

<template>
  <main>
    <p v-if="status === 'pending'">Laddar...</p>
    <p v-else-if="error">Kunde inte hämta aktivitet</p>
    <div v-else-if="activity">
      <h1>{{ activity.title }}</h1>
      <p>Aktivitetsdetaljer</p>
      <p>
        {{ formatDateTime(activity.startsAt) }} -
        {{ formatDateTime(activity.endsAt) }}
      </p>
    </div>
  </main>
</template>
