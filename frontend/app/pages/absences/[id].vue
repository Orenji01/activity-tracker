<script setup lang="ts">
import type { Absence } from "~~/interfaces/absences";

const route = useRoute();

const absenceId = route.params.id;

const {
  data: absence,
  status,
  error,
} = await useFetch<Absence>(
  `http://localhost:3001/api/activities/${absenceId}`,
);
</script>

<template>
  <main>
    <h2>Anmäl frånvaro</h2>
    <p>Registrera en frånvaro för en deltagare</p>
  </main>
</template>
