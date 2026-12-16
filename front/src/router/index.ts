import { createRouter, createWebHistory } from "vue-router";
import LoginView from "@/views/LoginView.vue";
import StockView from "@/views/StockView.vue";
import ClientView from "@/views/ClientView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "login",
      component: LoginView,
    },
    {
      path: "/stock",
      name: "stock",
      component: StockView,
      meta: { roles: ["mecanicien", "responsable"] },
    },
    {
      path: "/client",
      name: "client",
      component: ClientView,
      meta: { roles: ["client"] },
    },
  ],
});

// La page d'arrivée selon le role
function pageSelonRole(role: string): string {
  if (role === "client") {
    return "/client";
  }
  return "/stock";
}

// Le controle du role avant chaque changement de page
router.beforeEach((to) => {
  const role = localStorage.getItem("role");
  const rolesAutorises = to.meta.roles as string[] | undefined;

  // Page publique : si déjà connecté, directement sur la page du role
  if (!rolesAutorises) {
    return role ? pageSelonRole(role) : true;
  }

  // Page protégée : il faut être connecté.
  if (!role) {
    return "/";
  }

  //   Connecté avec avec un rôle autorisé
  if (!rolesAutorises.includes(role)) {
    return pageSelonRole(role);
  }

  return true;
});

export default router;
