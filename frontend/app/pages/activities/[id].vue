<script setup lang="ts">
const route = useRoute();

const activityId = route.params.id;
</script>

<template>
  <div>{{ activityId }}</div>
</template>
