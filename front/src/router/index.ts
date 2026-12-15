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
    },
    {
      path: "/client",
      name: "client",
      component: ClientView,
    },
  ],
});

export default router;
