<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { NButton, NInput, NAlert } from "naive-ui";

const router = useRouter();

const email = ref("");
const motDePasse = ref("");
const erreur = ref("");

async function seConnecter() {
  // Validation côté fron, aucun champ vide
  if (email.value.trim() === "" || motDePasse.value === "") {
    erreur.value = "Tous les champs sont obligatoires";
    return;
  }

  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email.value, motDePasse: motDePasse.value }),
  });
  const data = await res.json();

  if (!res.ok) {
    erreur.value = data.message;
    return;
  }

  // Je garde que le token et le role de l'user
  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);

  // Redirection selon rôle
  if (data.role === "client") {
    router.push("/client");
  } else {
    router.push("/stock");
  }
}
</script>

<template>
  <main class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-sm border border-gray-200 rounded-lg p-6">
      <h1 class="text-2xl font-bold mb-1">Rustine</h1>
      <p class="text-gray-500 mb-6">Atelier de réparation de vélos</p>

      <n-alert v-if="erreur" type="error" class="mb-4">{{ erreur }}</n-alert>

      <form class="flex flex-col gap-4" @submit.prevent="seConnecter">
        <div>
          <span class="text-sm">Email</span>
          <n-input v-model:value="email" placeholder="responsable@rustine.fr" />
        </div>
        <div>
          <span class="text-sm">Mot de passe</span>
          <n-input v-model:value="motDePasse" type="password" 
          placeholder="Entrer votre mot de passe" />
        </div>
        <n-button type="primary" attr-type="submit">Se connecter</n-button>
      </form>
    </div>
  </main>
</template>
