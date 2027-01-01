<script setup lang="ts">
import type { Absence } from "../../../interfaces/absences";

const {
  data: absences,
  status,
  error,
} = await useFetch<Absence[]>("http://localhost:3001/api/absences");
</script>

<template>
  <main>
    <h2>Frånvaro</h2>
    <p>Här ser du rapporterad frånvaro och kan anmäla ny frånvaro</p>
    <p v-if="status === 'pending'">Laddar...</p>
    <p v-else-if="error">Kunde inte hämta frånvaron</p>
    <p v-else-if="absences?.length === 0">Finns inga rapporterade frånvaron</p>
    <ul v-else>
      <li v-for="absence in absences" :key="absence.id">
        <NuxtLink :to="`/absences/${absence.id}`"
          >{{ absence.participant.name }} --- {{ absence.activity.title }} --
          {{ absence.createdAt }}
        </NuxtLink>
      </li>
    </ul>
  </main>
</template>
