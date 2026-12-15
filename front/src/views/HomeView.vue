<script setup lang="ts">
import { ref, onMounted } from "vue";

const status = ref("chargement...");

onMounted(async () => {
  const res = await fetch("/api/health");
  const data = await res.json();
  status.value = data.status;
});
</script>

<template>
  <main>
    <h1 class="text-3xl font-bold text-blue-600">Rustine</h1>
    <p>API : {{ status }}</p>
  </main>
</template>
