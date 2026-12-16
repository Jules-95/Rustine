<script setup lang="ts">
import { ref, onMounted } from "vue";
import { NButton, NInput, NInputNumber, NTable, NAlert } from "naive-ui";
import type { Piece, PieceInput } from "@/types/Piece";
import { useRouter } from "vue-router";
import BoutonLogout from "@/components/BoutonLogout.vue";

const pieces = ref<Piece[]>([]);
const erreur = ref("");

// Champs du formulaire
const nom = ref("");
const prix = ref<number | null>(0);
const quantite = ref<number | null>(0);
const router = useRouter();
const token = localStorage.getItem("token");
const estResponsable = localStorage.getItem("role") === "responsable";

async function charger() {
  const res = await fetch("/api/pieces", {
    headers: { Authorization: `Bearer ${token}` },
  });

  // Session expirée (serveur redémarer) -> Retour login
  if (res.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/");
    return;
  }
  pieces.value = await res.json();
}

async function ajouter() {
  // Validation coté front : Pas de champ vide
  if (
    nom.value.trim() === "" ||
    prix.value === null ||
    quantite.value === null
  ) {
    erreur.value = "Tous les champs sont obligatoires";
    return;
  }
  const donnees: PieceInput = {
    nom: nom.value,
    prix: prix.value,
    quantite: quantite.value,
  };

  const res = await fetch("/api/pieces", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(donnees),
  });

  if (!res.ok) {
    const data = await res.json();
    erreur.value = data.message;
    return;
  }

  erreur.value = "";
  nom.value = "";
  prix.value = 0;
  quantite.value = 0;
  await charger();
}

async function modifier(piece: Piece) {
  if (
    piece.nom.trim() === "" ||
    piece.prix === null ||
    piece.quantite === null
  ) {
    erreur.value = "Tous les champs sont obligatoires";
    return;
  }
  const donnees: PieceInput = {
    nom: piece.nom,
    prix: piece.prix,
    quantite: piece.quantite,
  };

  const res = await fetch(`/api/pieces/${piece.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(donnees),
  });

  if (!res.ok) {
    const data = await res.json();
    erreur.value = data.message;
    return;
  }

  erreur.value = "";
  await charger();
}

async function supprimer(id: string) {
  const res = await fetch(`/api/pieces/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const data = await res.json();
    erreur.value = data.message;
    return;
  }
  await charger();
}

onMounted(charger);
</script>

<template>
  <main class="max-w-3xl mx-auto p-4">
    <div class="flex items-center justify-between mb-4">
      <h1 class="text-2xl font-bold">Stock des pièces</h1>
      <BoutonLogout />
    </div>

    <n-alert v-if="erreur" type="error" class="mb-4">{{ erreur }}</n-alert>

    <h2 v-if="estResponsable" class="text-lg font-semibold mb-2">
      Ajouter une pièce
    </h2>
    <form
      v-if="estResponsable"
      class="flex flex-col gap-3 sm:flex-row sm:items-end mb-8"
      @submit.prevent="ajouter"
    >
      <div class="flex-1">
        <span class="text-sm">Nom</span>
        <n-input v-model:value="nom" placeholder="Chambre à air" />
      </div>
      <div>
        <span class="text-sm">Prix (€)</span>
        <n-input-number v-model:value="prix" :min="0" />
      </div>
      <div>
        <span class="text-sm">Quantité</span>
        <n-input-number v-model:value="quantite" :min="0" />
      </div>
      <n-button type="primary" attr-type="submit">Ajouter</n-button>
    </form>

    <h2 class="text-lg font-semibold mb-2">Pièces en stock</h2>
    <div class="overflow-x-auto">
      <n-table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prix (€)</th>
            <th>Quantité</th>
            <th v-if="estResponsable">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="piece in pieces" :key="piece.id">
            <!-- Responsable : champs modifiables -->
            <template v-if="estResponsable">
              <td><n-input v-model:value="piece.nom" size="small" /></td>
              <td>
                <n-input-number
                  v-model:value="piece.prix"
                  :min="0"
                  size="small"
                />
              </td>
              <td>
                <n-input-number
                  v-model:value="piece.quantite"
                  :min="0"
                  size="small"
                />
              </td>
              <td>
                <div class="flex gap-2">
                  <n-button size="small" type="primary" @click="modifier(piece)"
                    >Enregistrer</n-button
                  >
                  <n-button
                    size="small"
                    type="error"
                    @click="supprimer(piece.id)"
                    >Supprimer</n-button
                  >
                </div>
              </td>
            </template>

            <!-- Mécanicien : lecture seule -->
            <template v-else>
              <td>{{ piece.nom }}</td>
              <td>{{ piece.prix }} €</td>
              <td>{{ piece.quantite }}</td>
            </template>
          </tr>
        </tbody>
      </n-table>
    </div>
  </main>
</template>
