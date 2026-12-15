<script setup lang="ts">
import { useRouter } from "vue-router";
import { NButton } from "naive-ui";

const router = useRouter();

async function seDeconnecter() {
  const token = localStorage.getItem("token");

  // Pour que le back supprime la session 
  await fetch("/api/logout", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });

  // Vider le navigateur + redirection au login
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  router.push("/");
}
</script>

<template>
  <n-button @click="seDeconnecter">Déconnexion</n-button>
</template>