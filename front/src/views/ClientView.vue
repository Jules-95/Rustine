<template>
  <main class="max-w-3xl mx-auto p-4">
    <div class="flex items-center justify-between mb-4">
      <h1 class="text-2xl font-bold">Espace client</h1>
      <BoutonLogout />
    </div>
    <p class="text-gray-600">
      La prise de rendez-vous n'est pas encore disponible.
    </p>
  </main>
</template>

<script setup lang="ts">
import BoutonLogout from '@/components/BoutonLogout.vue';
</script>
