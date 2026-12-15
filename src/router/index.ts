import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "@/layouts/MainLayout.vue";
import HomeView from "@/views/HomeView.vue";
import IllustratorView from "@/views/IllustratorView.vue";
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: MainLayout,
      children: [
        {
          path: "",
          name: "home",
          component: HomeView,
        },
        {
          path: "illustrator", // URL: /illustrator
          name: "illustrator",
          component: () => import("@/views/IllustratorView.vue"),
        },
      ],
    },
  ],
});

export default router;
